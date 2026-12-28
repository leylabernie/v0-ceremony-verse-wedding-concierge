import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createHash } from "node:crypto";
import { sendCeremonyVerseEmail, ceremonyVerseBusinessEmail, escapeHtml } from "@/lib/consultation-email";
import { buildWarmLeadFeasibilityMessage } from "@/lib/consultation-booking";
import { buildCalculatorResultsEmail } from "@/lib/emails/calculator-results";
import { buildWelcomeLeadEmail } from "@/lib/emails/welcome-lead";
import { buildStrategyMatchEmail } from "@/lib/emails/strategy-match-confirmation";
import { buildContractChecklistEmail } from "@/lib/emails/resort-contract-checklist";

export const runtime = "nodejs";

// Customer-facing success requires the requested email (when provided/required) and a confirmed business handoff.

const optionalText = (max: number) =>
  z.string().trim().max(max).optional().default("");

const leadCaptureSchema = z
  .object({
    // Optional name; email alone is sufficient to request a calculator breakdown
    name: optionalText(120),
    email: optionalText(254),
    // Optional contact (required if email is omitted on resort-contract-checklist)
    whatsapp: optionalText(40),
    // Source context
    source: optionalText(40), // "calculator" | "chat" | "resort-contract-checklist" | ...
    calculatorType: optionalText(60),
    pageUrl: optionalText(500),
    destination: optionalText(160),
    // CRM detail (all optional; chat/calculator may supply a subset)
    targetDates: optionalText(80),
    guestCount: optionalText(16),
    eventsPlanned: optionalText(300),
    budgetRange: optionalText(80),
    // Escalation
    escalationFlag: z.boolean().optional().default(false),
    escalationReason: optionalText(200),
    // Arbitrary calculator results payload (kept as JSON string or object)
    results: z.unknown().optional(),
    // Honeypot
    website: optionalText(120),
  })
  .superRefine((data, ctx) => {
    const emailValid = data.email.length > 0 && z.string().email().safeParse(data.email).success;
    if (data.email.length > 0 && !emailValid) {
      ctx.addIssue({
        code: "custom",
        path: ["email"],
        message: "Please provide a valid email.",
      });
      return;
    }

    if (data.source === "resort-contract-checklist") {
      if (!emailValid && data.whatsapp.replace(/\s+/g, "").length < 7) {
        ctx.addIssue({
          code: "custom",
          path: ["email"],
          message: "Please enter a valid email or WhatsApp number.",
        });
      }
      return;
    }

    if (!emailValid) {
      ctx.addIssue({
        code: "custom",
        path: ["email"],
        message: "Please provide a valid email.",
      });
    }
  });

type LeadCapture = z.infer<typeof leadCaptureSchema>;

/** CRM field mapping shared with the Google Sheet / HubSpot schema. */
function buildCrmRecord(lead: LeadCapture, requestId: string) {
  const isChecklist = lead.source === "resort-contract-checklist";
  return {
    requestId,
    timestamp: new Date().toISOString(),
    name: lead.name,
    email: lead.email,
    phone: lead.whatsapp,
    whatsapp: lead.whatsapp,
    stage:
      lead.source === "chat"
        ? "chat-lead"
        : isChecklist
          ? "checklist-lead"
          : "calculator-lead",
    destination: lead.destination,
    targetDates: lead.targetDates,
    guestCount: lead.guestCount,
    eventsPlanned: lead.eventsPlanned,
    budgetRange: lead.budgetRange,
    siteSource: "ceremonyverse.com",
    nextStep:
      lead.source === "chat"
        ? "follow-up"
        : isChecklist
          ? "checklist-unlock"
          : "email-results",
    status: "New Lead",
    offerTag:
      lead.source === "chat"
        ? "chat"
        : isChecklist
          ? "resort-contract-checklist"
          : "calculator",
    calculatorType: lead.calculatorType,
    pageUrl: lead.pageUrl,
    escalationFlag: lead.escalationFlag,
    escalationReason: lead.escalationReason,
    results: lead.results ?? null,
  };
}

async function postJson(
  url: string | undefined,
  payload: unknown,
  timeoutMs = 8000,
): Promise<boolean> {
  const target = url?.trim();
  if (!target) return false;

  let parsed: URL;
  try {
    parsed = new URL(target);
  } catch {
    return false;
  }
  if (parsed.protocol !== "https:") return false;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(parsed, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: controller.signal,
    });
    return response.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

async function sendConfirmationEmail(lead: LeadCapture, key: string): Promise<boolean> {
  if (lead.source === "chat" || !lead.email) return false;
  const message =
    lead.source === "resort-contract-checklist"
      ? buildContractChecklistEmail({
          name: lead.name,
          destination: lead.destination,
          guestCount: lead.guestCount,
        })
      : lead.source === "room-block-tracker"
        ? buildWelcomeLeadEmail({ name: lead.name, targetDates: lead.targetDates })
        : lead.source === "strategy-matcher"
          ? buildStrategyMatchEmail({ name: lead.name, email: lead.email, results: lead.results })
          : buildCalculatorResultsEmail(lead);
  return sendCeremonyVerseEmail({
    to: lead.email,
    replyTo: ceremonyVerseBusinessEmail(),
    ...message,
    idempotencyKey: `lead-customer-${key}`,
  });
}

async function sendBusinessHandoff(lead: LeadCapture, requestId: string, key: string): Promise<boolean> {
  const { timestamp: _timestamp, ...record } = buildCrmRecord(lead, requestId);
  const details = JSON.stringify(record, null, 2);
  const label = lead.name || lead.email || lead.whatsapp;
  const warmLeadReply = buildWarmLeadFeasibilityMessage(lead.name);
  return sendCeremonyVerseEmail({
    to: ceremonyVerseBusinessEmail(),
    replyTo: lead.email || ceremonyVerseBusinessEmail(),
    subject: `CeremonyVerse ${
      lead.source === "chat"
        ? "chat"
        : lead.source === "resort-contract-checklist"
          ? "contract checklist"
          : "calculator"
    } request — ${label}`,
    text: `${details}\n\nWarm-lead reply template:\n${warmLeadReply}`,
    html: `<h1>New CeremonyVerse request</h1><pre style="white-space:pre-wrap">${escapeHtml(details)}</pre><h2>Warm-lead reply template</h2><p>${escapeHtml(warmLeadReply)}</p>`,
    idempotencyKey: `lead-business-${key}`,
  });
}

function safeOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
    const requestHost = forwardedHost || request.headers.get("host") || request.nextUrl.host;
    return new URL(origin).host === requestHost;
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  if (!safeOrigin(request)) {
    return NextResponse.json({ success: false, error: "Invalid request origin." }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request." },
      { status: 400 },
    );
  }

  if (JSON.stringify(body).length > 100_000) {
    return NextResponse.json({ success: false, error: "This worksheet is too large to email." }, { status: 413 });
  }
  const parsed = leadCaptureSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: parsed.error.issues[0]?.message || "Please provide a valid email." },
      { status: 400 },
    );
  }

  // Honeypot: silently accept bot submissions.
  if (parsed.data.website) {
    return NextResponse.json({ success: true });
  }

  const lead = parsed.data;
  // Retries of the same request reuse provider idempotency keys within the day.
  const key = createHash("sha256").update(JSON.stringify({
    ...lead, day: new Date().toISOString().slice(0, 10),
  })).digest("hex");
  const requestId = key.slice(0, 32);
  const crmRecord = buildCrmRecord(lead, requestId);

  // 2-5. Fire best-effort integrations in parallel.
  const [sheetDelivered, confirmationSent, businessDelivered] = await Promise.all([
    postJson(process.env.LEAD_SHEET_WEBHOOK_URL, {
      event: "ceremonyverse.lead.captured",
      ...crmRecord,
    }),
    sendConfirmationEmail(lead, key),
    sendBusinessHandoff(lead, requestId, key),
  ]);

  const handoffConfirmed = sheetDelivered || businessDelivered;
  const emailRequired =
    lead.source !== "chat" && !(lead.source === "resort-contract-checklist" && !lead.email);
  const success = handoffConfirmed && (!emailRequired || confirmationSent);

  // A requested worksheet email is not consent for an automated marketing sequence.
  if (!success) {
    return NextResponse.json({
      success: false,
      error: confirmationSent
        ? "Your email was sent, but we could not confirm Mini received your request. Please contact bhamini@ceremonyverse.com."
        : "We could not confirm delivery. Please try again or contact bhamini@ceremonyverse.com.",
      delivery: { sheet: sheetDelivered, business: businessDelivered, confirmationEmail: confirmationSent },
    }, { status: 503 });
  }

  if (lead.escalationFlag) {
    await postJson(process.env.ESCALATION_WEBHOOK_URL, {
      event: "ceremonyverse.lead.escalation", requestId,
      name: lead.name, whatsapp: lead.whatsapp, destination: lead.destination,
      guestCount: lead.guestCount, budget: lead.budgetRange,
      weddingDate: lead.targetDates, trigger: lead.escalationReason || "hot-lead",
      siteSource: "ceremonyverse.com",
    });
  }
  return NextResponse.json({
    success: true, requestId,
    delivery: { sheet: sheetDelivered, business: businessDelivered, confirmationEmail: confirmationSent },
  });
}

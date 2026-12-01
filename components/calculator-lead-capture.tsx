"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";
import {
  destinationNameFromSlug,
  extractDestinationSlug,
} from "@/lib/widget-config";

const WHATSAPP_NUMBER = "12153419990"; // +1 215-341-9990

interface ResultSignals {
  destination: string | null;
  guestCount: number | null;
  estimatedTotal: number | null;
  summaryLines: string[];
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function formatCalculatorName(calculatorType: string): string {
  return (
    calculatorType
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase())
      .trim() || "Wedding Planning Calculator"
  );
}

function formatLabel(key: string): string {
  return key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

function parsePositiveNumber(val: unknown): number | null {
  if (typeof val === "number" && Number.isFinite(val) && val > 0) {
    return val;
  }
  if (typeof val === "string") {
    const cleaned = val.replace(/[$,\s]/g, "").trim();
    if (!cleaned) return null;
    const parsed = Number(cleaned);
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }
  return null;
}

function pickNumber(
  record: Record<string, unknown>,
  keys: string[],
): number | null {
  for (const key of keys) {
    const num = parsePositiveNumber(record[key]);
    if (num !== null) return num;
  }
  return null;
}

function pickString(
  record: Record<string, unknown>,
  keys: string[],
): string | null {
  for (const key of keys) {
    const val = record[key];
    if (typeof val === "string" && val.trim().length > 0) {
      return val.trim();
    }
  }
  return null;
}

function isCurrencyKey(key: string): boolean {
  return /(cost|budget|total|price|estimate|spend|fee|perguest|deposit)/i.test(
    key,
  );
}

function extractResultSignals(results: unknown): ResultSignals {
  const record = asRecord(results);
  if (!record) {
    return {
      destination: null,
      guestCount: null,
      estimatedTotal: null,
      summaryLines: [],
    };
  }

  const destination = pickString(record, [
    "destination",
    "location",
    "region",
    "selectedDestination",
  ]);
  const guestCount = pickNumber(record, [
    "guestCount",
    "guests",
    "totalGuests",
    "estimatedGuests",
  ]);
  const estimatedTotal = pickNumber(record, [
    "estimatedTotal",
    "totalCost",
    "totalBudget",
    "total",
    "grandTotal",
    "budget",
  ]);

  const summaryLines: string[] = [];
  for (const [key, val] of Object.entries(record)) {
    if (summaryLines.length >= 6) break;
    if (typeof val === "string" && val.trim()) {
      summaryLines.push(`${formatLabel(key)}: ${val.trim()}`);
    } else if (typeof val === "number" && Number.isFinite(val)) {
      const formatted = isCurrencyKey(key)
        ? formatUsd(val)
        : val.toLocaleString("en-US");
      summaryLines.push(`${formatLabel(key)}: ${formatted}`);
    }
  }

  return {
    destination,
    guestCount,
    estimatedTotal,
    summaryLines,
  };
}

function buildWhatsAppHref({
  calculatorType,
  destination,
  signals,
  name,
  email,
  pathname,
}: {
  calculatorType: string;
  destination: string;
  signals: ResultSignals;
  name: string;
  email: string;
  pathname: string;
}): string {
  const calcName = formatCalculatorName(calculatorType);
  const lines: string[] = [
    `Hi Mini! I just used the CeremonyVerse ${calcName} and would love to review my summary:`,
  ];

  const detailLines: string[] = [];
  if (destination && !signals.destination) {
    detailLines.push(`• Destination: ${destination}`);
  }
  for (const line of signals.summaryLines) {
    detailLines.push(`• ${line}`);
  }
  if (name.trim()) {
    detailLines.push(`• Name: ${name.trim()}`);
  }
  if (email.trim()) {
    detailLines.push(`• Email: ${email.trim()}`);
  }

  if (detailLines.length > 0) {
    lines.push("", ...detailLines);
  }

  if (pathname) {
    lines.push("", `Page: https://www.ceremonyverse.com${pathname}`);
  }

  lines.push(
    "",
    "I'd like to talk about booking a free 30-minute consultation or starting with the $300 Feasibility & Action Plan.",
  );

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join("\n"),
  )}`;
}

function ConsultationAndPlanInvite({
  calculatorType,
  destination,
  signals,
  scheduleHref,
  feasibilityHref,
}: {
  calculatorType: string;
  destination: string;
  signals: ResultSignals;
  scheduleHref: string;
  feasibilityHref: string;
}) {
  const query = new URLSearchParams();
  if (destination) query.set("destination", destination);
  if (signals.guestCount) query.set("guests", String(signals.guestCount));
  if (signals.estimatedTotal) {
    query.set("estimate", String(Math.round(signals.estimatedTotal)));
  }
  const suffix = query.toString() ? `&${query.toString()}` : "";

  const consultationUrl = `${scheduleHref}${
    scheduleHref.includes("?") ? "&" : "?"
  }from=${encodeURIComponent(calculatorType)}-consultation${suffix}`;

  const feasibilityUrl = `${feasibilityHref}${
    feasibilityHref.includes("?") ? "&" : "?"
  }from=${encodeURIComponent(calculatorType)}-feasibility-plan${suffix}`;

  const isHigherScope =
    calculatorType.toLowerCase().includes("budget") ||
    (signals.guestCount !== null && signals.guestCount >= 120) ||
    (signals.estimatedTotal !== null && signals.estimatedTotal >= 75000);

  const heading = destination
    ? `Next step for your ${destination} wedding${
        signals.guestCount ? ` (~${signals.guestCount} guests)` : ""
      }`
    : "Ready to turn these numbers into a real plan?";

  return (
    <div className="mt-6 border-t border-[#e6dfd5] pt-5 print:hidden">
      <p className="font-serif text-lg font-semibold text-[#2f2f2f]">
        {heading}
      </p>
      <p className="mt-1.5 text-sm leading-6 text-[#4d453d]">
        Book a{" "}
        <strong className="font-semibold text-[#2f2f2f]">
          free 30-minute consultation with Mini
        </strong>{" "}
        to review your numbers and resort proposals, or start with our{" "}
        <strong className="font-semibold text-[#2f2f2f]">
          $300 Feasibility &amp; Action Plan
        </strong>{" "}
        to review up to two proposals, room-block exposure, and missing cost
        categories in writing.{" "}
        <span className="font-medium text-[#2f2f2f]">
          Signing an eligible CeremonyVerse destination-planning contract within
          30 days after written plan delivery credits the full $300 toward the
          planning service fee, and Founding Families terms are available for the
          first five planning contracts.
        </span>
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Link
          href={consultationUrl}
          onClick={() =>
            trackEvent("calculator_cta_click", {
              calculator_name: calculatorType,
              next_step: "mini_consultation",
              destination: destination || "unspecified",
            })
          }
          className={`inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition ${
            !isHigherScope
              ? "bg-[#7a6841] text-white hover:bg-[#5e4a40]"
              : "border border-[#7a6841] bg-white text-[#7a6841] hover:bg-[#7a6841] hover:text-white"
          }`}
        >
          Book Free 30-Min Consultation with Mini
        </Link>

        <Link
          href={feasibilityUrl}
          onClick={() =>
            trackEvent("calculator_cta_click", {
              calculator_name: calculatorType,
              next_step: "feasibility_action_plan",
              destination: destination || "unspecified",
            })
          }
          className={`inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition ${
            isHigherScope
              ? "bg-[#7a6841] text-white hover:bg-[#5e4a40]"
              : "border border-[#7a6841] bg-white text-[#7a6841] hover:bg-[#7a6841] hover:text-white"
          }`}
        >
          Start with the $300 Feasibility &amp; Action Plan
        </Link>

        <Link
          href="/pricing/#founding-families"
          onClick={() =>
            trackEvent("calculator_cta_click", {
              calculator_name: calculatorType,
              next_step: "founding_family_details",
            })
          }
          className="text-sm font-medium text-[#7a6841] underline underline-offset-4 hover:text-[#5e4a40]"
        >
          Founding Family program details
        </Link>
      </div>
    </div>
  );
}

/**
 * Inline lead-capture offer shown AFTER a calculator's results are displayed.
 *
 * It never gates the calculator itself — the calculator is fully usable without
 * submitting. On submit it POSTs to /api/lead-capture with the calculator
 * context and (optional) results snapshot, and also provides an optional
 * "Send via WhatsApp" button (+1 215-341-9990) pre-filled with the summary.
 *
 * Design: uses existing brand tokens (--cv-accent #7a6841, --cv-border) and the
 * site's rounded-full button system. No new colors introduced.
 */
export function CalculatorLeadCapture({
  calculatorType,
  results,
  source = "calculator",
  className = "",
  scheduleHref = "/schedule/",
  feasibilityHref = "/destination-wedding-feasibility-plan/",
}: {
  /** Short identifier, e.g. "budget-planner", "guest-logistics". */
  calculatorType: string;
  /** Optional snapshot of the current results to email/store. */
  results?: unknown;
  /** Optional CRM source tag; defaults to "calculator" for the legacy surfaces. */
  source?: string;
  className?: string;
  /** Optional override for the 30-min consultation booking URL. */
  scheduleHref?: string;
  /** Optional override for the $300 Feasibility & Action Plan URL. */
  feasibilityHref?: string;
}) {
  const pathname = usePathname() || "";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

  const signals = extractResultSignals(results);
  const destinationSlug = extractDestinationSlug(pathname);
  const destination =
    signals.destination || destinationNameFromSlug(destinationSlug) || "";

  const whatsappHref = buildWhatsAppHref({
    calculatorType,
    destination,
    signals,
    name,
    email,
    pathname,
  });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    if (!email.trim()) {
      setError("Please add your email.");
      return;
    }

    setStatus("submitting");
    setError("");

    try {
      const response = await fetch("/api/lead-capture/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          whatsapp: whatsapp.trim(),
          source,
          calculatorType,
          results,
          destination,
          pageUrl:
            typeof window !== "undefined" ? window.location.href : pathname,
          website,
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success || !result.delivery?.confirmationEmail) {
        throw new Error(result.error || "Email delivery could not be confirmed.");
      }

      trackEvent("calculator_lead_capture", { calculatorType });
      setStatus("success");
    } catch (failure) {
      setStatus("error");
      setError(
        failure instanceof Error
          ? failure.message
          : "Please email bhamini@ceremonyverse.com for help.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        className={`rounded-2xl border border-[#e6dfd5] bg-[#f8f6f2] p-6 text-[#2f2f2f] ${className}`.trim()}
      >
        <p className="font-serif text-xl font-semibold text-[#7a6841]">
          Check your inbox
        </p>
        <p className="mt-2 text-sm leading-6 text-[#4d453d]">
          Your results and the five questions have been sent. Check your inbox and spam folder.
          Your request has also been passed to Mini.
        </p>
        <div className="mt-4 print:hidden">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("calculator_cta_click", {
                calculator_name: calculatorType,
                next_step: "send_via_whatsapp_post_email",
              })
            }
            className="inline-flex items-center justify-center rounded-full border border-[#7a6841] bg-white px-6 py-2.5 text-sm font-semibold text-[#7a6841] transition hover:bg-[#7a6841] hover:text-white"
          >
            Send via WhatsApp
          </a>
        </div>
        <ConsultationAndPlanInvite
          calculatorType={calculatorType}
          destination={destination}
          signals={signals}
          scheduleHref={scheduleHref}
          feasibilityHref={feasibilityHref}
        />
      </div>
    );
  }

  return (
    <div
      id="calculator-lead-capture" className={`rounded-2xl border border-[#e6dfd5] bg-[#f8f6f2] p-6 ${className}`.trim()}
    >
      <p className="font-serif text-xl font-semibold text-[#7a6841]">
        📩 Want Mini to stress-test these numbers against real Mexico resort minimums?
      </p>
      <p className="mt-2 text-sm leading-6 text-[#4d453d]">
        Email yourself a copy of what you just built (plus the five questions to
        ask before signing any resort proposal), or send your summary straight to
        Mini on WhatsApp. No spam.
      </p>
      <form onSubmit={handleSubmit} className="mt-4 grid gap-3 sm:grid-cols-3">
        {/* Honeypot field — visually hidden, ignored by humans. */}
        <input
          type="text"
          name="website"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <label className="flex flex-col text-sm font-medium text-[#4d453d]">
          <span className="sr-only">First name (optional)</span>
          <input
            type="text"
            placeholder="First name (optional)"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="rounded-lg border border-[#e6dfd5] bg-white px-3 py-2.5 text-sm text-[#2f2f2f] outline-none focus:border-[#7a6841]"
          />
        </label>
        <label className="flex flex-col text-sm font-medium text-[#4d453d]">
          <span className="sr-only">Email</span>
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="rounded-lg border border-[#e6dfd5] bg-white px-3 py-2.5 text-sm text-[#2f2f2f] outline-none focus:border-[#7a6841]"
          />
        </label>
        <label className="flex flex-col text-sm font-medium text-[#4d453d]">
          <span className="sr-only">WhatsApp (optional)</span>
          <input
            type="tel"
            placeholder="WhatsApp (optional)"
            value={whatsapp}
            onChange={(event) => setWhatsapp(event.target.value)}
            className="rounded-lg border border-[#e6dfd5] bg-white px-3 py-2.5 text-sm text-[#2f2f2f] outline-none focus:border-[#7a6841]"
          />
        </label>
        <div className="flex flex-wrap items-center gap-3 sm:col-span-3">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center justify-center rounded-full bg-[#7a6841] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#5e4a40] disabled:opacity-60"
          >
            {status === "submitting" ? "Sending…" : "Email Me My Breakdown"}
          </button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("calculator_cta_click", {
                calculator_name: calculatorType,
                next_step: "send_via_whatsapp",
                destination: destination || "unspecified",
              })
            }
            className="inline-flex items-center justify-center rounded-full border border-[#7a6841] bg-white px-6 py-3 text-sm font-semibold text-[#7a6841] transition hover:bg-[#7a6841] hover:text-white"
          >
            Send via WhatsApp
          </a>
        </div>
        {error ? (
          <p className="text-sm text-[#a13b2f] sm:col-span-3" role="alert">
            {error}
          </p>
        ) : null}
      </form>
      <ConsultationAndPlanInvite
        calculatorType={calculatorType}
        destination={destination}
        signals={signals}
        scheduleHref={scheduleHref}
        feasibilityHref={feasibilityHref}
      />
    </div>
  );
}

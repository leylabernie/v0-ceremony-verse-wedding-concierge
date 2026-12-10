import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { ceremonyVerseBusinessEmail, escapeHtml, sendCeremonyVerseEmail } from "@/lib/consultation-email"

export const runtime = "nodejs"

const schema = z.object({
  formType: z.enum(["proposal-audit", "site-inspection", "general-question"]),
  workspace: z.string().trim().max(120).optional().default(""),
  resortName: z.string().trim().max(160).optional().default(""),
  guestCount: z.string().trim().max(20).optional().default(""),
  quoteTotal: z.string().trim().max(40).optional().default(""),
  notes: z.string().trim().max(3000).optional().default(""),
  dates: z.string().trim().max(160).optional().default(""),
  meetings: z.string().trim().max(300).optional().default(""),
  subject: z.string().trim().max(160).optional().default(""),
  question: z.string().trim().max(3000).optional().default(""),
  email: z.string().trim().email().max(254),
  website: z.string().trim().max(120).optional().default(""), // honeypot
})

const rateStore = new Map<string, { count: number; resetAt: number }>()
function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const cur = rateStore.get(ip)
  if (!cur || cur.resetAt <= now) {
    rateStore.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 })
    return false
  }
  cur.count += 1
  rateStore.set(ip, cur)
  return cur.count > 12
}
function ipOf(req: NextRequest): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
}

function labelFor(formType: string): string {
  if (formType === "proposal-audit") return "Resort Proposal for Audit"
  if (formType === "site-inspection") return "Site Inspection Request (Mon–Thu)"
  return "Guest Block / Transfer / Planning Question"
}

export async function POST(request: NextRequest) {
  if (isRateLimited(ipOf(request))) {
    return NextResponse.json({ ok: false, error: "Too many requests. Please email bhamini@ceremonyverse.com." }, { status: 429 })
  }
  let body: unknown
  try {
    const raw = await request.text()
    if (Buffer.byteLength(raw, "utf8") > 24_000) return NextResponse.json({ ok: false, error: "Request too large." }, { status: 413 })
    body = JSON.parse(raw)
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 })
  }
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Please check your email and required fields." }, { status: 400 })
  }
  if (parsed.data.website) return NextResponse.json({ ok: true })
  const d = parsed.data
  const rows: Array<[string, string]> = [
    ["Form", labelFor(d.formType)],
    ["Workspace", d.workspace],
    ["Email", d.email],
    ["Resort", d.resortName],
    ["Guest count", d.guestCount],
    ["Quote total", d.quoteTotal],
    ["Preferred dates", d.dates],
    ["Tastings / meetings", d.meetings],
    ["Subject", d.subject],
    ["Notes / question", d.notes || d.question],
  ]
  const htmlRows = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><th style="text-align:left;padding:8px;border-bottom:1px solid #e6dfd5">${escapeHtml(k)}</th><td style="padding:8px;border-bottom:1px solid #e6dfd5;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`)
    .join("")
  const textRows = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n")

  const subject = `CeremonyVerse Portal — ${labelFor(d.formType)} — ${d.email}`
  const html = `<h1 style="font-family:Georgia,serif">Portal request — ${escapeHtml(labelFor(d.formType))}</h1><table style="border-collapse:collapse;width:100%;max-width:760px">${htmlRows}</table><p style="color:#6d625c;margin-top:16px">Reply within 24 hours per portal guarantee. Workspace: ${escapeHtml(d.workspace || "demo")}</p>`
  const text = `Portal request — ${labelFor(d.formType)}\n\n${textRows}`

  const delivered = await sendCeremonyVerseEmail({
    to: ceremonyVerseBusinessEmail(),
    replyTo: d.email,
    subject,
    html,
    text,
  })

  // Also forward to webhook if configured (reuse existing plumbing env)
  const webhook = process.env.CEREMONYVERSE_LEAD_WEBHOOK_URL?.trim()
  if (webhook) {
    try {
      const url = new URL(webhook)
      if (url.protocol === "https:") {
        const c = new AbortController()
        const t = setTimeout(() => c.abort(), 8000)
        await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json", ...(process.env.CEREMONYVERSE_LEAD_WEBHOOK_SECRET ? { Authorization: `Bearer ${process.env.CEREMONYVERSE_LEAD_WEBHOOK_SECRET}` } : {}) },
          body: JSON.stringify({ event: "ceremonyverse.portal.request", formType: d.formType, workspace: d.workspace, email: d.email, submittedAt: new Date().toISOString(), data: d }),
          signal: c.signal,
          cache: "no-store",
        }).catch(() => {})
        clearTimeout(t)
      }
    } catch {}
  }

  if (!delivered && !webhook) {
    // In dev without RESEND_API_KEY, still acknowledge so the demo preview
    // works — the portal uses $0 infra and browser storage. Email delivery
    // is attempted when env is configured; otherwise direct WhatsApp/email is shown.
    return NextResponse.json({ ok: true, queued: true })
  }
  return NextResponse.json({ ok: true })
}

import { escapeHtml } from "@/lib/consultation-email"
import { GOOGLE_CALENDAR_BOOKING_URL } from "@/lib/consultation-booking"
import { TOOLKIT_PDF } from "@/lib/ceremony-toolkit"

export const CALCULATOR_TOOLKIT_PDF_URL = `https://www.ceremonyverse.com${TOOLKIT_PDF}`

const WHATSAPP_NUMBER = "12153419990" // +1 215-341-9990
const FEASIBILITY_PLAN_URL = "https://www.ceremonyverse.com/destination-wedding-feasibility-plan/"
const FOUNDING_FAMILIES_URL = "https://www.ceremonyverse.com/pricing/#founding-families"

export const decisionQuestions = [
  "Is this the complete cost?",
  "Will the guest plan hold?",
  "Can each cultural event actually happen here?",
  "Who is responsible during wedding week?",
  "What must be written before we say yes?",
] as const

function resultLines(value: unknown, label = "", depth = 0): string[] {
  if (depth > 8) return [label + ": See the saved worksheet for additional detail."]
  if (value !== null && typeof value === "object") {
    return Object.entries(value).flatMap(([key, entry]) => {
      const heading = key.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]/g, " ")
      return resultLines(entry, label ? `${label} / ${heading}` : heading, depth + 1)
    })
  }
  return [`${label || "Result"}: ${value === null || value === undefined ? "Not entered" : String(value)}`]
}

export function buildCalculatorResultsEmail(lead: {
  name?: string
  calculatorType: string
  results?: unknown
  destination?: string
}) {
  const name = (lead.name ?? "").trim().split(/\s+/)[0] || "there"
  const rawType = (lead.calculatorType ?? "").trim()
  const tool = rawType.replace(/[_-]/g, " ") || "planning worksheet"
  const destination = (lead.destination ?? "").trim()
  const lines = lead.results === undefined ? ["No results were entered."] : resultLines(lead.results)
  const guide = "https://www.ceremonyverse.com/before-signing-indian-wedding-resort-proposal/"
  const pdfUrl = CALCULATOR_TOOLKIT_PDF_URL
  const questions = decisionQuestions.map((question, i) => `${i + 1}. ${question}`).join("\n")

  const feasibilityParams = new URLSearchParams({
    from: `${rawType || "calculator"}-email-feasibility-plan`,
  })
  if (destination) feasibilityParams.set("destination", destination)
  const feasibilityUrl = `${FEASIBILITY_PLAN_URL}?${feasibilityParams.toString()}`

  const whatsappSummary = [
    `Hi Mini! I just got my CeremonyVerse ${tool} results via email and would love to review my next steps.`,
    destination ? `Destination: ${destination}` : "",
    ...lines.slice(0, 5),
  ]
    .filter(Boolean)
    .join("\n")
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappSummary)}`

  return {
    subject: "Your CeremonyVerse results + the 5 Decision Questions",
    text: `Hi ${name},\n\nHere is your ${tool} snapshot:\n\n${lines.join("\n")}\n\nThese are planning estimates based on your entries, not resort quotes or confirmed prices.\n\nThe 5 Decision Questions\n${questions}\n\nRead the guide: ${guide}\nDownload the printable PDF toolkit: ${pdfUrl}\n\n---\nYOUR NEXT STEP\n\n1) Book a free 30-minute consultation with Mini directly on my calendar:\n${GOOGLE_CALENDAR_BOOKING_URL}\n\n2) Or start with our $300 Feasibility & Action Plan (reviews up to two proposals, room-block exposure, and missing cost categories in writing):\n${feasibilityUrl}\nNote: Signing an eligible CeremonyVerse destination-planning contract within 30 days after written plan delivery credits the full $300 toward the planning service fee, and Founding Families terms are available for the first five planning contracts (${FOUNDING_FAMILIES_URL}).\n\nPrefer WhatsApp? Message me directly with your summary pre-filled:\n${whatsappUrl}\n\nFor help with your next decision, you can also reply directly to this email.\n\nMini\nCeremonyVerse\nbhamini@ceremonyverse.com\n+1 (215) 341-9990`,
    html: `<div style="font-family:Arial,sans-serif;max-width:680px;color:#1f1f1f;line-height:1.6">
  <p>Hi ${escapeHtml(name)},</p>
  <h1 style="font-size:22px;margin-bottom:12px">Your ${escapeHtml(tool)} snapshot</h1>
  <ul style="padding-left:20px">${lines.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ul>
  <p style="color:#4d453d;font-size:14px">These are planning estimates based on your entries, not resort quotes or confirmed prices.</p>

  <h2 style="font-size:18px;margin-top:24px;margin-bottom:8px">The 5 Decision Questions</h2>
  <ol style="padding-left:20px">${decisionQuestions.map((question) => `<li>${escapeHtml(question)}</li>`).join("")}</ol>
  <p><a href="${guide}" style="color:#7a6841">Read the complete decision guide</a></p>
  <p><a href="${pdfUrl}" style="color:#7a6841">Download the printable CeremonyVerse PDF toolkit</a></p>

  <div style="margin-top:24px;padding:20px;background-color:#f8f6f2;border:1px solid #e6dfd5;border-radius:12px">
    <h2 style="font-size:18px;margin:0 0 8px 0;color:#7a6841">Choose Your Next Step</h2>
    <p style="margin:0 0 14px 0;font-size:14px;color:#4d453d">
      Bring your numbers to a <strong>free 30-minute consultation with Mini</strong>, or start with our
      <strong>$300 Feasibility &amp; Action Plan</strong> to review up to two proposals, room-block exposure, and missing cost categories in writing.
      <strong>Signing an eligible CeremonyVerse destination-planning contract within 30 days after written plan delivery credits the full $300 toward the planning service fee, and Founding Families terms are available for the first five planning contracts.</strong>
    </p>
    <p style="margin:0 0 10px 0">
      <a href="${escapeHtml(GOOGLE_CALENDAR_BOOKING_URL)}" style="display:inline-block;padding:10px 20px;background-color:#7a6841;color:#ffffff;text-decoration:none;border-radius:999px;font-weight:bold;font-size:14px">Book Free 30-Min Call with Mini</a>
    </p>
    <p style="margin:0 0 10px 0;font-size:14px">
      <a href="${escapeHtml(feasibilityUrl)}" style="color:#7a6841;font-weight:bold">Start with the $300 Feasibility &amp; Action Plan</a> &nbsp;|&nbsp; <a href="${FOUNDING_FAMILIES_URL}" style="color:#7a6841">Founding Families details</a>
    </p>
    <p style="margin:0;font-size:14px">
      Prefer WhatsApp? <a href="${escapeHtml(whatsappUrl)}" style="color:#7a6841;font-weight:bold">Send your summary to Mini on WhatsApp (+1 215-341-9990)</a>
    </p>
  </div>

  <p style="margin-top:20px">For help with your next decision, reply directly to this email.</p>
  <p>Mini<br/>CeremonyVerse<br/>bhamini@ceremonyverse.com<br/>+1 (215) 341-9990</p>
</div>`,
  }
}

import { RESORT_CONTRACT_CHECKLIST_ITEMS } from "@/lib/resort-contract-checklist"
import { escapeHtml } from "@/lib/consultation-email"
import { SITE_URL } from "@/lib/seo"

export function buildContractChecklistEmail(input: {
  name?: string
  destination?: string
  guestCount?: string
}) {
  const greetingName = input.name?.trim() || "there"
  const contextLine =
    input.destination || input.guestCount
      ? `Context noted: ${[
          input.destination ? `Destination: ${input.destination}` : "",
          input.guestCount ? `Estimated guests: ${input.guestCount}` : "",
        ]
          .filter(Boolean)
          .join(" · ")}`
      : ""

  const textLines = [
    `Hi ${greetingName},`,
    "",
    "Here is your 12-Point Mexico & Caribbean Resort Contract Trap Checklist for Indian Weddings.",
    ...(contextLine ? [contextLine, ""] : [""]),
    ...RESORT_CONTRACT_CHECKLIST_ITEMS.map(
      (item) => `${item.number}. ${item.title}\n   Ask in writing: ${item.clauseToDemand}`,
    ),
    "",
    "Next practical steps (no pressure):",
    `- Audit up to 2 resort proposals in writing ($300 Feasibility & Action Plan, 100% credited within 30 days): ${SITE_URL}/pricing/`,
    `- Book a free 30-minute consultation with Mini: ${SITE_URL}/schedule/?from=contract-checklist-email`,
    "- WhatsApp Mini: https://wa.me/12153419990",
    "",
    "Warmly,",
    "Mini Patel · CeremonyVerse",
  ]

  const listHtml = RESORT_CONTRACT_CHECKLIST_ITEMS.map(
    (item) =>
      `<li style="margin-bottom:12px;"><strong>${escapeHtml(item.number)}. ${escapeHtml(item.title)}</strong><br/><span>${escapeHtml(item.clauseToDemand)}</span></li>`,
  ).join("")

  const html = `
    <div style="font-family:Georgia,serif;color:#1f1f1f;max-width:640px;margin:0 auto;line-height:1.6;">
      <p>Hi ${escapeHtml(greetingName)},</p>
      <p>Here is your <strong>12-Point Mexico &amp; Caribbean Resort Contract Trap Checklist for Indian Weddings</strong>.</p>
      ${contextLine ? `<p style="color:#7a6841;font-weight:600;">${escapeHtml(contextLine)}</p>` : ""}
      <ol style="padding-left:20px;">${listHtml}</ol>
      <p style="margin-top:20px;">
        <strong>Ready for Mini to review your resort quotes?</strong><br/>
        <a href="${SITE_URL}/pricing/">See the $300 Feasibility &amp; Action Plan</a> (100% credited within 30 days) or
        <a href="${SITE_URL}/schedule/?from=contract-checklist-email">book a free 30-minute consultation</a>.
      </p>
      <p>Warmly,<br/>Mini Patel · CeremonyVerse</p>
    </div>
  `.trim()

  return {
    subject: "Your 12-Point Resort Contract Trap Checklist for Indian Weddings",
    text: textLines.join("\n"),
    html,
  }
}

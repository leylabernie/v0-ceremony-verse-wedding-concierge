import { NextRequest, NextResponse } from "next/server"
import Stripe from "stripe"
import { ceremonyVerseBusinessEmail, escapeHtml } from "@/lib/consultation-email"
import { OFFERS, isOfferId } from "@/lib/offers"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

function htmlFields(session: Stripe.Checkout.Session) {
  return (session.custom_fields || [])
    .map((field) => {
      const value = field.text?.value ?? field.numeric?.value ?? field.dropdown?.value ?? ""
      const label = field.label.custom || "Checkout response"
      return value ? `<tr><th align="left">${escapeHtml(label)}</th><td>${escapeHtml(String(value))}</td></tr>` : ""
    })
    .join("")
}

function textFields(session: Stripe.Checkout.Session) {
  return (session.custom_fields || [])
    .map((field) => {
      const value = field.text?.value ?? field.numeric?.value ?? field.dropdown?.value ?? ""
      const label = field.label.custom || "Checkout response"
      return value ? `${label}: ${String(value)}` : ""
    })
    .filter(Boolean)
    .join("\n")
}

async function sendEmail({
  to,
  subject,
  html,
  text,
  idempotencyKey,
}: {
  to: string
  subject: string
  html: string
  text: string
  idempotencyKey: string
}) {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) return false
  const from = process.env.CEREMONYVERSE_LEAD_FROM_EMAIL?.trim() || "CeremonyVerse <bhamini@ceremonyverse.com>"
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 8_000)
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey,
      },
      body: JSON.stringify({ from, to: [to], subject, html, text }),
      cache: "no-store",
      signal: controller.signal,
    })
    return response.ok
  } catch (error) {
    console.error("Payment notification email could not be sent", error)
    return false
  } finally {
    clearTimeout(timeout)
  }
}

async function notifyPaidSession(session: Stripe.Checkout.Session) {
  const offerId = session.metadata?.offer
  const offer = isOfferId(offerId) ? OFFERS[offerId] : null
  const email = session.customer_details?.email || session.customer_email || ""
  const name = session.customer_details?.name || ""
  const fieldsHtml = htmlFields(session)
  const fieldsText = textFields(session)
  const total = typeof session.amount_total === "number" ? `$${(session.amount_total / 100).toFixed(2)} USD` : "Amount not supplied"
  const ownerEmail = process.env.LEAD_NOTIFICATION_EMAIL?.trim() || ceremonyVerseBusinessEmail()
  const businessNotified = await sendEmail({
    to: ownerEmail,
    subject: `PAID ${offer?.name || "CeremonyVerse offer"} — ${total}`,
    html: `<h1>Paid CeremonyVerse checkout</h1><p><strong>Offer:</strong> ${escapeHtml(offer?.name || offerId || "Unknown offer")}</p><p><strong>Amount:</strong> ${escapeHtml(total)}</p><p><strong>Buyer:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p><p><strong>Source:</strong> ${escapeHtml(session.metadata?.from || "unknown")}</p><p><strong>Stripe session:</strong> ${escapeHtml(session.id)}</p><table>${fieldsHtml}</table>`,
    text: `PAID CeremonyVerse checkout\nOffer: ${offer?.name || offerId || "Unknown offer"}\nAmount: ${total}\nBuyer: ${name} (${email})\nSource: ${session.metadata?.from || "unknown"}\nSession: ${session.id}\n${fieldsText}`,
    idempotencyKey: `cv-paid-owner-${session.id}`,
  })

  const buyerNotified = email
    ? await sendEmail({
        to: email,
        subject: "CeremonyVerse payment received",
        html: `<h1>Thank you${name ? `, ${escapeHtml(name)}` : ""}</h1><p>We received your payment for ${escapeHtml(offer?.name || "your CeremonyVerse service")} (${escapeHtml(total)}). Mini will follow up about the details you submitted. Keep any Stripe confirmation or invoice for your records.</p><p>Questions? Email <a href="mailto:bhamini@ceremonyverse.com">bhamini@ceremonyverse.com</a> or message Mini on WhatsApp at <a href="https://wa.me/12153419990">+1 (215) 341-9990</a>.</p>`,
        text: `Thank you${name ? `, ${name}` : ""}. CeremonyVerse received your payment for ${offer?.name || "your service"} (${total}). Mini will follow up about the details you submitted. Questions? bhamini@ceremonyverse.com or WhatsApp +1 (215) 341-9990.`,
        idempotencyKey: `cv-paid-buyer-${session.id}`,
      })
    : false

  return { businessNotified, buyerNotified }
}

export async function POST(request: NextRequest) {
  const signature = request.headers.get("stripe-signature")
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim()
  if (!signature) {
    return NextResponse.json({ received: false, reason: "bad-signature" }, { status: 400 })
  }
  if (!webhookSecret || !process.env.STRIPE_SECRET_KEY?.trim()) {
    return NextResponse.json({ received: false, reason: "webhook-not-configured" }, { status: 503 })
  }

  const rawBody = await request.text()
  let event: Stripe.Event
  try {
    const stripe = process.env.STRIPE_SECRET_KEY?.trim()
      ? new Stripe(process.env.STRIPE_SECRET_KEY.trim())
      : null
    if (!stripe) throw new Error("Stripe secret key is not configured")
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret)
  } catch {
    return NextResponse.json({ received: false, reason: "bad-signature" }, { status: 400 })
  }

  try {
    if (
      event.type === "checkout.session.completed" ||
      event.type === "checkout.session.async_payment_succeeded"
    ) {
      const session = event.data.object as Stripe.Checkout.Session
      if (session.payment_status !== "paid") {
        return NextResponse.json({ received: true, notified: false, reason: "payment-not-complete" })
      }
      const notified = await notifyPaidSession(session)
      return NextResponse.json({ received: true, notified })
    }

    if (event.type === "payment_intent.payment_failed") {
      const intent = event.data.object as Stripe.PaymentIntent
      const owner = process.env.LEAD_NOTIFICATION_EMAIL?.trim() || ceremonyVerseBusinessEmail()
      const lastError = intent.last_payment_error?.message || "No decline detail supplied by Stripe."
      const notified = await sendEmail({
        to: owner,
        subject: "CeremonyVerse payment failed — internal alert",
        html: `<h1>Payment attempt failed</h1><p>This internal alert is for Mini only. No buyer email was sent.</p><p><strong>Payment intent:</strong> ${escapeHtml(intent.id)}</p><p><strong>Amount:</strong> ${escapeHtml(typeof intent.amount === "number" ? `$${(intent.amount / 100).toFixed(2)} ${intent.currency.toUpperCase()}` : "Unknown")}</p><p><strong>Details:</strong> ${escapeHtml(lastError)}</p>`,
        text: `Payment attempt failed (internal alert only; no buyer email sent).\nPayment intent: ${intent.id}\nAmount: ${typeof intent.amount === "number" ? `$${(intent.amount / 100).toFixed(2)} ${intent.currency.toUpperCase()}` : "Unknown"}\nDetails: ${lastError}`,
        idempotencyKey: `cv-failed-owner-${intent.id}`,
      })
      return NextResponse.json({ received: true, notified })
    }

    // Payment-intent success is acknowledged; Checkout session events are the
    // canonical path for the buyer and owner notifications.
    return NextResponse.json({ received: true, ...(event.type === "payment_intent.succeeded" ? {} : { ignored: true }) })
  } catch (error) {
    console.error("Stripe webhook event handling failed", { type: event.type, error })
    // Acknowledge the verified event to avoid retry storms; email delivery is
    // intentionally best-effort and logged for operator review.
    return NextResponse.json({ received: true, notified: false })
  }
}

import { NextRequest, NextResponse } from "next/server"
import Stripe from "stripe"
import { OFFERS, PAYMENT_ENTITY, isOfferId } from "@/lib/offers"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

function stripeClient() {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim()
  if (!secretKey) return null
  return new Stripe(secretKey)
}

function siteOrigin(request: NextRequest) {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (configured) {
    try {
      const url = new URL(configured)
      if (url.protocol === "https:" || url.hostname === "localhost") return url.origin
    } catch {
      // Fall through to a validated deployment origin.
    }
  }

  const requestUrl = request.nextUrl
  const hostname = requestUrl.hostname.toLowerCase()
  const trustedHost =
    hostname === "ceremonyverse.com" ||
    hostname.endsWith(".ceremonyverse.com") ||
    hostname.endsWith(".vercel.app") ||
    hostname.endsWith(".e2b.app") ||
    hostname === "localhost"
  return trustedHost ? requestUrl.origin : "https://www.ceremonyverse.com"
}

function checkoutFields(offerId: "f300" | "f150" | "f200" | "f799" | "f2499"): Stripe.Checkout.SessionCreateParams.CustomField[] {
  if (offerId === "f300") {
    return [
      { key: "wedding_date", label: { type: "custom", custom: "Wedding date or timeframe" }, type: "text", optional: false },
      { key: "guest_count", label: { type: "custom", custom: "Estimated guest count" }, type: "numeric", optional: false },
      { key: "proposal_link", label: { type: "custom", custom: "Resort proposal link (if available)" }, type: "text", optional: true },
    ]
  }
  return [
    { key: "wedding_date", label: { type: "custom", custom: "Wedding date or timeframe" }, type: "text", optional: false },
    { key: "outfit_count", label: { type: "custom", custom: "Approximate number of outfits" }, type: "numeric", optional: false },
    { key: "timeline", label: { type: "custom", custom: "When do you need the outfits?" }, type: "text", optional: false },
  ]
}

function withDescriptorSuffix(
  params: Stripe.Checkout.SessionCreateParams,
  suffix?: string,
): Stripe.Checkout.SessionCreateParams {
  if (!suffix) return params
  return {
    ...params,
    payment_intent_data: {
      ...params.payment_intent_data,
      statement_descriptor_suffix: suffix.slice(0, 22),
    },
  }
}

export async function GET(request: NextRequest) {
  const offerId = request.nextUrl.searchParams.get("offer")
  const from = (request.nextUrl.searchParams.get("from") || "site")
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "-")
    .slice(0, 64)
  const origin = siteOrigin(request)

  if (!isOfferId(offerId)) {
    return NextResponse.redirect(new URL("/schedule/?from=checkout-invalid-offer", origin), 303)
  }

  const stripe = stripeClient()
  if (!stripe) {
    return NextResponse.redirect(
      new URL(`/schedule/?from=checkout-unconfigured-${offerId}`, origin),
      303,
    )
  }

  const offer = OFFERS[offerId]
  const successUrl = new URL("/thank-you/?payment=success&session_id={CHECKOUT_SESSION_ID}", origin).toString()
  const cancelUrl = new URL(`/schedule/?from=checkout-cancelled-${offerId}`, origin).toString()
  const metadata = {
    offer: offer.id,
    from,
    legal_entity: PAYMENT_ENTITY,
  }
  const params: Stripe.Checkout.SessionCreateParams = {
    mode: "payment",
    customer_creation: "always",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: offer.amount,
          product_data: { name: offer.name, description: offer.description },
        },
      },
    ],
    custom_fields: checkoutFields(offerId),
    invoice_creation: { enabled: true },
    custom_text: {
      submit: {
        message:
          offerId === "f300"
            ? "By paying, you accept the written Feasibility & Action Plan scope. The $300 fee is credited toward an eligible CeremonyVerse planning fee if you sign within 30 days after delivery; it is non-refundable once work begins."
            : offerId === "f150"
              ? "By paying, you accept the Groom Outfit Sourcing scope. Outfit cost, stitching, and shipping are the client's responsibility. Garments, shipping, customs, taxes, brokerage, and alterations are separate unless agreed in writing."
              : offerId === "f200"
                ? "By paying, you accept the Bridal Lehenga Sourcing scope. One bridal lehenga shopping, with free jewelry recommendations included. Lehenga cost, stitching, and shipping are the client's responsibility. Garments, shipping, customs, taxes, brokerage, and alterations are separate unless agreed in writing."
                : offerId === "f2499"
                  ? "By paying, you accept the Full Bridal Concierge scope. Bride, groom, bridal party, and family for three events. Garments, shipping, customs, taxes, brokerage, and alterations are separate unless agreed in writing."
                  : "By paying, you accept the Guided Family Sourcing scope. Bride, groom, parents, and two siblings. Garments, shipping, customs, taxes, brokerage, and alterations are separate unless agreed in writing.",
      },
      after_submit: {
        message: "Payment received. This confirms your checkout. Mini will follow up about the details submitted."
      },
    },
    metadata,
    payment_intent_data: { metadata },
    success_url: successUrl,
    cancel_url: cancelUrl,
    allow_promotion_codes: false,
  }

  const suffix = process.env.STRIPE_STATEMENT_SUFFIX?.trim()
  try {
    let session: Stripe.Checkout.Session
    try {
      session = await stripe.checkout.sessions.create(withDescriptorSuffix(params, suffix))
    } catch (error) {
      const stripeError = error as Stripe.StripeRawError
      const message = stripeError.message || ""
      const descriptorFailure = Boolean(suffix) && /statement descriptor/i.test(message)
      if (!descriptorFailure) throw error
      console.warn("Stripe rejected the optional statement descriptor suffix; retrying without it.")
      session = await stripe.checkout.sessions.create(params)
    }

    if (!session.url) throw new Error("Stripe Checkout session did not include a hosted URL")
    return NextResponse.redirect(session.url, 303)
  } catch (error) {
    console.error("Could not create Stripe Checkout session", {
      offer: offerId,
      code: (error as Stripe.StripeRawError).code,
    })
    return NextResponse.redirect(new URL(`/schedule/?from=checkout-error-${offerId}`, origin), 303)
  }
}

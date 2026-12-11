import { isOfferId, type OfferId } from "@/lib/offers"

const PAYMENT_LINK_ENV: Record<OfferId, string[]> = {
  f300: ["NEXT_PUBLIC_CHECKOUT_F300_URL", "NEXT_PUBLIC_STRIPE_FEASIBILITY_URL"],
  f150: ["NEXT_PUBLIC_CHECKOUT_F150_URL"],
  f200: ["NEXT_PUBLIC_CHECKOUT_F200_URL"],
  f799: ["NEXT_PUBLIC_CHECKOUT_F799_URL"],
  f2499: ["NEXT_PUBLIC_CHECKOUT_F2499_URL"],
}

function configuredPaymentLink(offer: OfferId): string | undefined {
  for (const key of PAYMENT_LINK_ENV[offer]) {
    const candidate = process.env[key]?.trim()
    if (!candidate) continue

    try {
      const url = new URL(candidate)
      if (url.protocol === "https:") return url.toString()
    } catch {
      // Invalid public link configuration is ignored; the first-party checkout
      // route remains the safe default.
    }
  }
  return undefined
}

export function buildCheckoutHref(offer: OfferId, from = "site") {
  const paymentLink = configuredPaymentLink(offer)
  if (paymentLink) return paymentLink
  const source = from.toLowerCase().replace(/[^a-z0-9_-]/g, "-").slice(0, 64) || "site"
  return `/api/checkout?offer=${offer}&from=${encodeURIComponent(source)}`
}

export function resolveCheckoutHref(value: unknown, from = "site") {
  return isOfferId(value) ? buildCheckoutHref(value, from) : "/schedule/?from=checkout-invalid-offer"
}

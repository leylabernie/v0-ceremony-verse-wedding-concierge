export const PAYMENT_ENTITY = "Glamour Retail & Events"

export const OFFERS = {
  f300: {
    id: "f300",
    name: "Destination Wedding Feasibility & Action Plan",
    amount: 30_000,
    priceLabel: "$300",
    description:
      "A written feasibility and action plan for a Gujarati or Hindu destination wedding. The fee is credited to an eligible CeremonyVerse planning fee if the planning agreement is signed within 30 days after plan delivery. Non-refundable once work begins.",
  },
  f799: {
    id: "f799",
    name: "Guided India Sourcing",
    amount: 79_900,
    priceLabel: "$799",
    description:
      "Guided remote sourcing support for wedding outfits from India. Products, shipping, customs, taxes, brokerage, and alterations are separate unless agreed in writing.",
  },
  f2499: {
    id: "f2499",
    name: "Full Bridal Concierge",
    amount: 249_900,
    priceLabel: "$2,499",
    description:
      "Full coordination for wedding outfits from India for the couple and wedding party up to eight people. Products, shipping, customs, taxes, brokerage, and alterations are separate unless agreed in writing.",
  },
} as const

export type OfferId = keyof typeof OFFERS

export function isOfferId(value: unknown): value is OfferId {
  return typeof value === "string" && Object.hasOwn(OFFERS, value)
}

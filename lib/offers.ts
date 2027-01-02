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
  f150: {
    id: "f150",
    name: "Groom Outfit Sourcing",
    amount: 15_000,
    priceLabel: "$150",
    description:
      "One groom outfit. Outfit cost, stitching, and shipping are the client's responsibility. Products, shipping, customs, taxes, brokerage, and alterations are separate unless agreed in writing.",
  },
  f200: {
    id: "f200",
    name: "Bridal Lehenga Sourcing",
    amount: 20_000,
    priceLabel: "$200",
    description:
      "One bridal lehenga shopping, with free jewelry recommendations included. Lehenga cost, stitching, and shipping are the client's responsibility. Products, shipping, customs, taxes, brokerage, and alterations are separate unless agreed in writing.",
  },
  f799: {
    id: "f799",
    name: "Guided Family Sourcing",
    amount: 79_900,
    priceLabel: "$799",
    description:
      "Bride, groom, parents, and two siblings. Products, shipping, customs, taxes, brokerage, and alterations are separate unless agreed in writing.",
  },
  f2499: {
    id: "f2499",
    name: "Full Bridal Concierge",
    amount: 249_900,
    priceLabel: "$2,499",
    description:
      "Bride, groom, bridal party, and family for three events. Products, shipping, customs, taxes, brokerage, and alterations are separate unless agreed in writing.",
  },
} as const

export type OfferId = keyof typeof OFFERS

export function isOfferId(value: unknown): value is OfferId {
  return typeof value === "string" && Object.hasOwn(OFFERS, value)
}

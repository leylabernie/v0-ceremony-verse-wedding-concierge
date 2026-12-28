export type PlanningCalloutTool = "budget-tracker" | "strategy-matcher"

export interface PlanningCalloutInput {
  tool: PlanningCalloutTool
  guestCount: number | null
  eldersTraveling: boolean
  hasHavan: boolean
  hasBaraat: boolean
  hasOutdoorEvents: boolean
  dietaryNeeds: string[]
}

export interface PlanningCalloutItem {
  id:
    | "room-block-fees"
    | "havan-permits"
    | "baraat-route"
    | "elder-mobility"
    | "weather-backup"
    | "dietary-kitchen"
    | "halal-kitchen"
  category: "Contract & Fees" | "Ceremony & Comfort"
  title: string
  detail: string
}

export interface PlanningCalloutContent {
  eyebrow: string
  heading: string
  intro: string
  items: PlanningCalloutItem[]
  isDefault: boolean
}

const VEG_DIETARY_PATTERN = /jain|satvik|pure\s+vegetarian/i
const HALAL_DIETARY_PATTERN = /halal/i

/**
 * Pure trigger logic for the ungated dynamic CRO callout shown on the
 * Budget Calculator and Resort Strategy Matcher.
 */
export function buildPlanningCalloutContent(
  input: PlanningCalloutInput,
): PlanningCalloutContent {
  const items: PlanningCalloutItem[] = []
  const guestCount =
    typeof input.guestCount === "number" && Number.isFinite(input.guestCount) && input.guestCount > 0
      ? Math.floor(input.guestCount)
      : null

  if (guestCount !== null && guestCount >= 100) {
    items.push({
      id: "room-block-fees",
      category: "Contract & Fees",
      title: "Room-block attrition & outside-vendor / mandap day-pass fees",
      detail: `At ${guestCount.toLocaleString("en-US")} guests, small contract clauses turn into big numbers. Negotiate room-block attrition penalties, release deadlines, outside-vendor fees, and mandap or AV day-pass charges in writing before signing.`,
    })
  }

  if (input.hasHavan) {
    items.push({
      id: "havan-permits",
      category: "Ceremony & Comfort",
      title: "Open-flame Havan permits",
      detail:
        "Do not assume an open-flame Havan is allowed. Ask the resort for written approval of the exact flame or fire-pit format, location, officiant or vendor, safety rules, permits, and any added fees.",
    })
  }

  if (input.hasBaraat) {
    items.push({
      id: "baraat-route",
      category: "Ceremony & Comfort",
      title: "Baraat route & sound approvals",
      detail:
        "Confirm the exact procession route, surface access (horse, car, golf cart, or walking), staging area, dhol or sound curfew, and guest path in writing before locking in your timeline.",
    })
  }

  if (input.eldersTraveling) {
    items.push({
      id: "elder-mobility",
      category: "Ceremony & Comfort",
      title: "Elder mobility across resort grounds",
      detail:
        "Large properties can mean long walks, stairs, or soft sand. Request ground-floor or elevator-access rooms near ceremony venues, golf-cart shuttle coverage, and shaded seating in writing.",
    })
  }

  if (input.hasOutdoorEvents) {
    items.push({
      id: "weather-backup",
      category: "Ceremony & Comfort",
      title: "Written indoor weather backups",
      detail:
        "For outdoor events, ask the resort to name the exact indoor backup venue, guest capacity, weather decision-cutoff time, and any flip or AV charges in writing before you sign.",
    })
  }

  const strictVegNeeds = input.dietaryNeeds.filter((item) => VEG_DIETARY_PATTERN.test(item))
  if (strictVegNeeds.length > 0) {
    const labelList = strictVegNeeds.join(", ")
    items.push({
      id: "dietary-kitchen",
      category: "Ceremony & Comfort",
      title: `Custom kitchen confirmations (${labelList})`,
      detail:
        "Vegetarian does not automatically mean Jain or satvik. Get dish-by-dish confirmation — including no root vegetables (Jain) or no onion/garlic (satvik) where needed, cookware and cross-contact handling, and who prepares and serves each meal.",
    })
  }

  const hasHalal = input.dietaryNeeds.some((item) => HALAL_DIETARY_PATTERN.test(item))
  if (hasHalal) {
    items.push({
      id: "halal-kitchen",
      category: "Ceremony & Comfort",
      title: "Halal sourcing & kitchen handling",
      detail:
        "Ask for written confirmation of Halal-certified meat sourcing, cross-contact prevention during prep, and whether an in-house kitchen or approved outside caterer handles service.",
    })
  }

  const isDefault = items.length === 0
  const hasContractRisk = items.some((item) => item.id === "room-block-fees")

  return {
    eyebrow: "Free instant checklist · no email required",
    heading: isDefault
      ? "What to get in writing before signing a resort proposal"
      : hasContractRisk
        ? `Before you sign for ${guestCount!.toLocaleString("en-US")} guests: check these written terms`
        : "Based on your answers: confirm these items in writing",
    intro: isDefault
      ? input.tool === "budget-tracker"
        ? "Add your guest count and toggle any ceremony, elder-mobility, or dietary needs above to tailor this box. Even for smaller groups, verify venue minimums, taxes, service charges, and outside-vendor rules in writing before paying a deposit."
        : "Even before locking in a resort, confirm venue holds, taxes, service charges, outside-vendor rules, and cancellation deadlines in writing. You can step back anytime if your guest count, ceremonies, or dietary needs change."
      : "These are the resort clauses and operational details I flag first so you are not surprised after a deposit is paid — no hype, just written confirmation before you commit.",
    items,
    isDefault,
  }
}

export type ChecklistCategory =
  | "Room Block & Money"
  | "Vendors & Mandap"
  | "Ceremony & Weather"
  | "Catering & Kitchen"

export type ContractChecklistItem = {
  number: string
  id: string
  category: ChecklistCategory
  title: string
  trap: string
  clauseToDemand: string
}

export const RESORT_CONTRACT_CHECKLIST_ITEMS: ContractChecklistItem[] = [
  {
    number: "01",
    id: "room-block-attrition",
    category: "Room Block & Money",
    title: "Room-block attrition threshold & penalty math",
    trap: "Signing a 25–75+ room-night minimum without calculating how attrition penalties are billed if guest pickup lands 15% short.",
    clauseToDemand:
      "Confirm the exact minimum fill percentage (e.g., 80% vs. 90%), whether attrition is calculated per night or cumulatively across the stay, and how unused rooms are valued.",
  },
  {
    number: "02",
    id: "release-drop-dates",
    category: "Room Block & Money",
    title: "Penalty-free room release deadlines & drop dates",
    trap: "Missing early inventory drop dates or discovering that unsold rooms stay on the host's financial hook 90–120 days before arrival.",
    clauseToDemand:
      "Write down every milestone deposit, guest booking deadline, and penalty-free room-reduction window before signing the group contract.",
  },
  {
    number: "03",
    id: "building-assignments-elders",
    category: "Room Block & Money",
    title: "Building assignments, floor access & elder proximity",
    trap: "Locking in a room rate without written building placement — leaving grandparents on third-floor walkups or 10 minutes from the mandap.",
    clauseToDemand:
      "Attach written building cluster commitments, elevator/ground-floor priority for elders, and golf-cart shuttle coverage between rooms and ceremony spaces.",
  },
  {
    number: "04",
    id: "outside-vendor-day-passes",
    category: "Vendors & Mandap",
    title: "Outside mandap, decorator, DJ & photo vendor fees",
    trap: "Proposals that list a vague 'outside vendor fee' without breaking out per-person day passes, per-event surcharges, or AV vs. decor distinctions.",
    clauseToDemand:
      "Demand a complete written schedule of outside-vendor fees, day-pass rates, setup load-in hours, and buyout costs for decorators, DJs, dhol players, photo/video, and mehndi.",
  },
  {
    number: "05",
    id: "mandatory-mandap-staging-av",
    category: "Vendors & Mandap",
    title: "Mandatory in-house AV, rigging & mandap platform dimensions",
    trap: "Discovering late that your outside decorator must rent the resort's mandap platform or in-house AV trussing at fixed dimensions and premium rates.",
    clauseToDemand:
      "Confirm whether in-house AV or staging platforms are mandatory, get exact platform width/height limits in writing before fabrication, and verify generator/power access.",
  },
  {
    number: "06",
    id: "vendor-rooms-and-meals",
    category: "Vendors & Mandap",
    title: "Vendor overnight room minimums & crew meal charges",
    trap: "Surprise invoices for 3-night minimum guest-room stays per vendor team or high per-head resort vendor meal charges after 4+ hours on site.",
    clauseToDemand:
      "Get written confirmation of whether outside vendors need overnight rooms vs. day passes, plus exact crew meal rates, gratuity rules, and storage permissions.",
  },
  {
    number: "07",
    id: "open-flame-havan-permits",
    category: "Ceremony & Weather",
    title: "Open-flame Havan permits & kund safety rules",
    trap: "Assuming a resort that 'hosts Hindu weddings' automatically permits an open-flame Havan on a beach, gazebo, or oceanfront terrace.",
    clauseToDemand:
      "Obtain written sign-off for the exact fire/kund format, allowed fuel, wind-shielding or fire-extinguisher rules, officiant requirements, permits, and any added safety fee.",
  },
  {
    number: "08",
    id: "baraat-route-and-horse",
    category: "Ceremony & Weather",
    title: "Baraat route footing, traffic & trained horse/vehicle approvals",
    trap: "Booking a resort horse that has never been tested around 150 guests and loud dhol drums, or discovering soft sand and steep stairs along the route.",
    clauseToDemand:
      "Approve the exact paved route map, staging point, horse/vintage car/golf-cart permissions, insurance paperwork, cleanup owner, and noise clearance in writing.",
  },
  {
    number: "09",
    id: "sound-curfews-overtime",
    category: "Ceremony & Weather",
    title: "Outdoor dhol / Garba sound curfews & hourly overtime rates",
    trap: "Outdoor Garba or Sangeet music getting cut at 10:00 PM sharp, or steep unquoted hourly overtime fees for late-night dhol and reception dancing.",
    clauseToDemand:
      "Confirm decibel limits, exact outdoor sound cutoffs per venue, indoor after-party options, and hourly overtime pricing for staff, bar, and AV.",
  },
  {
    number: "10",
    id: "indoor-rain-backup-capacity",
    category: "Ceremony & Weather",
    title: "Named indoor rain-backup room, mandap height & flip cutoff",
    trap: "A generic 'indoor backup subject to availability' clause where the backup ballroom cannot fit 100–150 guests once the mandap, stage, and buffets are drawn.",
    clauseToDemand:
      "Name the guaranteed indoor room for each outdoor event, confirm seated capacity with mandap/stage drawn, verify ceiling height, decision cutoff hour, and flip fees.",
  },
  {
    number: "11",
    id: "jain-satvik-vegetarian-kitchen",
    category: "Catering & Kitchen",
    title: "Pure-vegetarian, satvik & Jain kitchen cross-contact addendum",
    trap: "Verbal promises that 'we do Indian vegetarian' — without separating onion, garlic, root vegetables (Jain), frying oil, or meat/seafood prep tools.",
    clauseToDemand:
      "Attach a dish-by-dish addendum specifying no onion/garlic (satvik) or no root veg (Jain), dedicated cookware/oil, ghee verification, and clear buffet signage for elders.",
  },
  {
    number: "12",
    id: "outside-chef-haldi-taxes",
    category: "Catering & Kitchen",
    title: "Outside Indian chef access, Haldi cleanup & stacked taxes",
    trap: "Unexpected outside-chef kitchen-supervision fees, Haldi shade/wash-up/turmeric-removal charges, and 16% VAT + 15–20% service charges stacked on every add-on.",
    clauseToDemand:
      "Confirm in-house Indian chef availability vs. outside-caterer fees, Haldi shade/wash-up/turmeric cleanup terms, and total tax + service-charge stacking on one normalized sheet.",
  },
]

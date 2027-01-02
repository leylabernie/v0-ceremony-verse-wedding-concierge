import { FeasibilityBriefPreview } from "@/components/feasibility-brief-preview"
import Link from "next/link"
import { WeddingBudgetExamples } from "@/components/wedding-budget-examples"
import { ChatWithMinisAssistantButton } from "@/components/chat-with-minis-assistant-button"
import { SeoNav } from "@/components/seo-nav"
import {
  buildBreadcrumb,
  buildFaqSchema,
  buildMetadata,
  buildServiceSchema,
  JsonLd,
} from "@/lib/seo"
import { destinationPackagePricingNote, mexicoAvailabilityMessage, mexicoPackages } from "@/lib/mexico-packages"
import {
  destinationFeasibilityCredit,
  destinationFeasibilityPlan,
  getFeasibilityPlanCta,
} from "@/lib/destination-feasibility-plan"
import { buildCheckoutHref } from "@/lib/checkout-links"

// Design: Editorial Proof, Not Pageantry. Keep the established high-clarity pricing
// system, while translating each scope choice into the calm and presence a bride values.

export const metadata = buildMetadata({
  path: "/pricing/",
  title: "Indian Destination Wedding Packages & Pricing",
  description:
    "CeremonyVerse pricing: $4,000 event coordination, $5,500 partial planning, $8,000 full planning, a $300 feasibility plan, and flat-fee India sourcing.",
  keywords:
    "CeremonyVerse pricing, Indian wedding sourcing cost, Cancun Indian wedding planner cost, Riviera Maya wedding planning, Punta Cana Indian wedding planning",
})

const tiers = [
  {
    name: "Groom Outfit Sourcing",
    price: "$150",
    numericPrice: 150,
    bestFor: "Best for: one groom outfit",
    description: "One groom outfit. Outfit cost, stitching, and shipping are the client's responsibility.",
    includes: [
      "Written style brief for one groom outfit",
      "Live video shopping session",
      "Measurement coordination and written approval",
      "Available pre-shipping review against approved reference",
      "U.S. or Canada shipping-document and tracking support",
      "Clear next steps for stitching and delivery",
    ],
    excludes: ["Outfit cost, stitching, and shipping", "Products, carrier charges, insurance, duties, taxes, brokerage, or alterations beyond the service scope"],
    href: "https://buy.stripe.com/28E4gydiiaKv7s10TveUU07",
    cta: "Order Groom Sourcing — $150",
    external: true,
  },
  {
    name: "Bridal Lehenga Sourcing",
    price: "$200",
    numericPrice: 200,
    bestFor: "Best for: one bridal lehenga",
    description: "One bridal lehenga shopping, with free jewelry recommendations included. Lehenga cost, stitching, and shipping are the client's responsibility.",
    includes: [
      "Written style, ceremony, and budget brief",
      "Live video shopping sessions",
      "Selection and measurement coordination",
      "Free jewelry recommendations",
      "Written approvals and order follow-up",
      "U.S. or Canada shipping-document and tracking support",
    ],
    excludes: ["Lehenga cost, stitching, and shipping", "Products, carrier charges, insurance, duties, taxes, brokerage, or alterations beyond the service scope"],
    href: "https://buy.stripe.com/6oUeVcguu7yj27H6dPeUU06",
    cta: "Get Bridal Lehenga Sourcing — $200",
    external: true,
  },
  {
    name: "Guided Family Sourcing",
    price: "$799",
    numericPrice: 799,
    bestFor: "Best for: bride, groom, parents, and two siblings",
    description: "Bride, groom, parents, and two siblings. Flat service fee only — garment cost is separate, paid direct to India at India prices; stitching, shipping, customs, taxes, brokerage, and alterations are itemized outside the fee.",
    includes: [
      "Written style, ceremony, and budget brief",
      "Two to four live video shopping sessions",
      "Selection and measurement coordination",
      "Written approvals and order follow-up",
      "Available pre-shipping review against approved references",
      "U.S. or Canada shipping-document and tracking support",
    ],
    excludes: ["Whole-party management beyond the agreed scope", "Products, carrier charges, insurance, duties, taxes, brokerage, or alterations"],
    featured: true,
  },
  {
    name: "Full Bridal Concierge",
    price: "$2,499",
    numericPrice: 2499,
    bestFor: "Best for: bride, groom, bridal party, and family for three events",
    description: "Bride, groom, bridal party, and family for three events. Flat service fee only — garment cost is separate, paid direct to India at India prices; stitching, shipping, customs, taxes, brokerage, and alterations are itemized outside the fee.",
    includes: [
      "Everything in Guided Family Sourcing",
      "Bride and groom wardrobe coordination",
      "Bridal party and family coordination for three events",
      "Centralized measurements and approvals",
      "Consolidated U.S. or Canada order and delivery support",
      "One primary CeremonyVerse contact",
    ],
    excludes: ["Local wedding planning or on-site execution", "Products, carrier charges, insurance, duties, taxes, brokerage, or alterations"],
  },
]

const serviceSchema = buildServiceSchema({
  name: "CeremonyVerse Wedding Services",
  description:
    "Published destination-wedding planning packages, a $300 feasibility plan, and flat-fee India shopping support for families across the United States and Canada.",
  url: "/pricing/",
  offers: [
    {
      name: destinationFeasibilityPlan.name,
      price: destinationFeasibilityPlan.price,
      description: destinationFeasibilityPlan.description,
    },
    ...mexicoPackages
      .filter((tier): tier is typeof tier & { numericPrice: number } => typeof tier.numericPrice === "number")
      .map((tier) => ({
        name: tier.name,
        price: tier.numericPrice,
        description: tier.description,
      })),
    ...tiers.map((tier) => ({
      name: tier.name,
      price: tier.numericPrice,
      description: tier.description,
    })),
  ],
})

const feasibilityServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: destinationFeasibilityPlan.name,
  description: destinationFeasibilityPlan.description,
  provider: {
    "@type": "Organization",
    name: "CeremonyVerse",
  },
  areaServed: ["US", "CA"],
  offers: {
    "@type": "Offer",
    price: "300.00",
    priceCurrency: "USD",
    url: "/pricing/",
  },
}

const breadcrumbSchema = buildBreadcrumb([{ name: "Pricing", url: "/pricing/" }])

const faqItems = [
  {
    question: "Does CeremonyVerse charge a percentage of the outfit price?",
    answer:
      "No. The four standard sourcing tiers use the USD flat service fees shown on this page for U.S. and Canadian clients — $150 Groom Outfit Sourcing, $200 Bridal Lehenga Sourcing, $799 Guided Family Sourcing, and $2,499 Full Bridal Concierge. Product costs, shipping, insurance, customs charges, taxes, brokerage, and alterations are separately itemized before approval.",
  },
  {
    question: "Do the same sourcing plans apply in Canada?",
    answer:
      "Yes. The standard service-tier fees are the same USD amounts for U.S. and Canadian clients. The selected vendor, carrier, and destination determine outside costs. Canadian duty, GST or HST, applicable provincial tax, brokerage, and disbursement charges are not included unless a signed agreement expressly says otherwise.",
  },
  {
    question: "What will my outfits cost?",
    answer:
      "The answer depends on fabric, handwork, customization, quantity, and vendor availability. Because every order differs, we do not promise a universal discount. Your written quote shows the actual options available for your project.",
  },
  {
    question: "Can I start with a free consultation?",
    answer:
      "Yes. Your first 30-minute introductory consultation on Google Calendar is free and does not require a contract or payment. The $300 Destination Wedding Feasibility & Action Plan and all planning or sourcing packages are separate paid services. Paid work begins only after you select a scope, approve its written terms, and complete the corresponding secure checkout."
  },
  {
    question: "Is the $300 plan fee credited if I continue with CeremonyVerse planning?",
    answer: destinationFeasibilityCredit,
  },
  {
    question: "What happens if you need more than the listed tiers cover?",
    answer:
      "We prepare a custom written scope based on the number of people, ceremonies, items, and timeline. You can review it before deciding whether to proceed.",
  },
  {
    question: "Is wedding planning included?",
    answer:
      "Yes. Published starting fees are $4,000 for Event Coordination & Management, $5,500 for Partial Planning & Coordination, and $8,000 for Full Planning & Design. Each package includes the family and guest coordination listed for that level. The final written proposal reflects the destination, dates, events, guest count, travel, staffing, and complexity. Third-party costs remain separate unless expressly included.",
  },
]

const protectsFaqItems = [
  {
    question: "Can I read your full contract and scope before paying a deposit?",
    answer:
      "Yes—always. We never ask for a blind deposit before you see our agreement. You receive our full scope of work, fee structure, and refund/credit terms in writing before you pay a dollar.",
  },
  {
    question: "Why do you charge a flat planning fee instead of being \"free\"?",
    answer:
      "\"Free\" destination-wedding travel agencies aren't actually free—they're compensated solely through resort room-block commissions and preferred-vendor incentives, and most stop at hotel rooms and airport transfers. Charging a transparent flat fee (starting with our $300 Feasibility & Action Plan, 100% credited within 30 days) ensures we work for you, not the resort's highest commission tier, and covers the real cultural and ceremony planning big travel agencies don't handle.",
  },
  {
    question: "Will my guests pay more for rooms in our block than if they booked online?",
    answer:
      "No. We review group-block rates against public resort pricing and negotiate price-matching and attrition protections into your resort contract before you sign, so your guests aren't penalized or overcharged to subsidize your wedding.",
  },
  {
    question: "What happens if a guest books outside the room block?",
    answer:
      "Many resorts charge day-pass fees or outside-guest penalties if a guest books separately. Before you sign a single resort contract, we walk you through the exact outside-guest policy, attrition deadlines, and complimentary room-night thresholds in plain English—and give your guests clear booking instructions so nobody gets blindsided at check-in.",
  },
  {
    question: "Do you only book rooms, or do you actually plan the Indian wedding events?",
    answer:
      "We handle the cultural, logistical, and guest-facing pieces that travel-only agencies leave behind: shortlist feasibility, resort contract audits, outside-vendor vs. in-house AV/decor math, Jain/satvik/vegetarian catering specs, local Mexico South Asian vendor coordination, and custom India outfit sourcing.",
  },
  {
    question: "How do you prevent surprise $100,000+ in-house AV and decor quotes after we book?",
    answer:
      "Before you lock in a resort, our $300 Feasibility & Action Plan audits the hidden costs most initial proposals leave out—mandatory in-house AV/mandap monopolies, outside-vendor fees ($800–$1,500+ per vendor), 3-night vendor room minimums, baraat sound curfews, and overtime rates. You see the real all-in math before signing.",
  },
  {
    question: "How fast do you reply, and who manages guest airport transfers?",
    answer:
      "We maintain a 24-hour reply guarantee—you communicate directly with Mini and our dedicated planning team, never a multi-day corporate ticket queue. For guest travel, we track flight manifests and arrival windows directly so guests aren't left stranded at the airport.",
  },
  {
    question: "What if we're just starting out and aren't ready for full planning?",
    answer:
      "Start with our $300 Feasibility & Action Plan (100% credited toward full planning within 30 days) or schedule a free intro call. You'll get an honest, zero-pressure breakdown of whether Cancún/Riviera Maya fits your guest count and budget—with zero budget-shaming and zero obligation to book more.",
  },
]

const faqSchema = buildFaqSchema([...faqItems, ...protectsFaqItems])


const planningDecisionRoutes = [
  {
    title: "You are still choosing a destination or resort",
    next: "Start with the free consultation",
    description: "Bring your date range, guest count, ceremony outline, and destination ideas. The first call identifies the next decision without payment or a contract.",
    href: "/schedule/?from=pricing-decision-guide",
  },
  {
    title: "You have proposals but need written answers",
    next: "Use the $300 feasibility plan",
    description: "Compare up to two current proposals, normalize guest and budget assumptions, and turn unanswered questions into a practical written action plan that makes the next conversation feel calmer.",
    href: "/schedule/?from=pricing-feasibility",
  },
  {
    title: "Your venue and vendors are largely in place",
    next: "Discuss Event Coordination",
    description: "Use a final handover and on-site management scope when your core decisions and contracts are already complete, so the couple and family can be more present during wedding week.",
    href: "/schedule/?from=pricing-decision-guide-coordination",
  },
  {
    title: "You need ongoing planning from the beginning",
    next: "Discuss Partial or Full Planning",
    description: "Choose a written planning scope based on the dates, event count, guest complexity, local requirements, staffing, and responsibility lines still to be confirmed—without carrying every moving part alone.",
    href: "/schedule/?from=pricing-decision-guide-planning",
  },
]

export default function PricingPage() {
  const feasibilityCta = getFeasibilityPlanCta()

  return (
    <main className="min-h-screen bg-[#faf8f5] text-[#1f1f1f]">
      <JsonLd id="schema-service" data={serviceSchema} />
      <JsonLd id="schema-feasibility-service" data={feasibilityServiceSchema} />
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />
      <JsonLd id="schema-faq" data={faqSchema} />
      <SeoNav />

      <section className="bg-[#1f1f1f] px-6 py-20 text-center text-white sm:py-28">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#c5a059]">
            Flat service fees
          </p>
          <h1 className="mb-6 font-serif text-5xl font-semibold !text-white sm:text-6xl">
            Destination Wedding Packages &amp; Pricing
          </h1>
          <p className="mx-auto max-w-3xl text-lg leading-8 text-white/80">
            Planning starts at $4,000 USD and India sourcing starts at $150 USD. India sourcing uses flat service fees instead of a percentage of the outfit price. Destination
            planning uses published starting fees and a wedding-specific written scope. Products, resorts, venues, vendors, travel, shipping, and customs
            are itemized outside the applicable CeremonyVerse service fee unless the proposal says otherwise.
          </p>
          <p className="mx-auto mt-5 max-w-3xl text-sm leading-6 text-white/65">
            CeremonyVerse serves families across the entire United States and Canada. Published service fees are in USD.
          </p>
        </div>
      </section>

      <section aria-label="Planning packages versus India outfit sourcing" className="bg-white px-6 py-10">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">Destination wedding planning packages</p>
            <p className="mt-3 leading-7 text-[#4d403a]">
              Planning packages start at $4,000+ Event Coordination, $5,500+ Partial Planning, and $8,000+ Full
              Planning &amp; Design — resort, travel &amp; vendor costs are separate. Your written proposal confirms
              the exact planning fee for your dates, events, guest count, and scope before you sign.
            </p>
            <Link href="#mexico-concierge" className="mt-4 inline-block font-semibold text-[#7a6841] underline underline-offset-4">Compare planning packages ↓</Link>
          </article>
          <article className="rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">India outfit sourcing</p>
            <p className="mt-3 leading-7 text-[#4d403a]">
              India outfit sourcing is a flat sourcing/styling service fee only — garment cost is separate, paid
              direct to India at India prices. The four tiers are $150 Groom Outfit Sourcing, $200 Bridal Lehenga
              Sourcing (with free jewelry recommendations), $799 Guided Family Sourcing, and $2,499 Full Bridal
              Concierge; stitching, shipping, customs, taxes, brokerage, and alterations are itemized outside the fee.
            </p>
            <Link href="#sourcing" className="mt-4 inline-block font-semibold text-[#7a6841] underline underline-offset-4">Compare sourcing tiers ↓</Link>
          </article>
        </div>
      </section>

      <section className="bg-white px-6 py-6">
        <div className="mx-auto max-w-6xl rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-6 sm:p-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">Proof &amp; trust — visible on every paid page</p>
              <h3 className="mt-2 font-serif text-xl font-semibold">Founder experience, independent reviews</h3>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#4d403a]">
                Event photos show Mini&apos;s three family destination weddings in Mexico (Hard Rock Cancún 2019, Generations Riviera Maya Feb 2023, Royalton 2024). They are not CeremonyVerse client weddings. Client case studies will be added only with written permission. Until then, read our independent profile:
              </p>
              <p className="mt-3 text-xs leading-5 text-[#6a5b52]">Questions first? <Link href="/schedule/?from=pricing-trust" className="font-semibold text-[#7a6841] underline underline-offset-4">Book a free 30-min consultation</Link> — replies within 24 hours.</p>
            </div>
            <a href="https://www.trustpilot.com/review/ceremonyverse.com" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#7a6841] px-6 py-3 text-sm font-semibold text-white hover:bg-[#6b5a36]">
              Read independent reviews on Trustpilot →
            </a>
          </div>
        </div>
      </section>

      <section id="founding-families" className="scroll-mt-40 bg-[#f4eee4] px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-serif text-3xl">Founding Families Program: the first five planning contracts, in writing</h2>
          <p className="mt-5 max-w-3xl leading-7"><strong>Eligibility:</strong> the first five families who sign a CeremonyVerse destination-planning contract (Event Coordination, Partial Planning, or Full Planning). A consultation call alone does not reserve a place — Founding Family status exists only when it is stated in your signed written agreement.</p>
          <ul className="mt-5 grid max-w-5xl gap-4 leading-7 text-[#4d403a] sm:grid-cols-2">
            <li className="rounded-xl bg-white p-5"><strong className="text-[#1f1f1f]">You plan directly with Mini.</strong> Bhamini (Mini) Patel is your single family-facing contact for the full planning scope — no call-center handoff between you and the person accountable for your written plan.</li>
            <li className="rounded-xl bg-white p-5"><strong className="text-[#1f1f1f]">Written line-item resort audit included.</strong> Before you sign a resort contract, your current resort proposal is reviewed line by line in writing — package inclusions, mandap/Baraat terms, sound limits, weather backup, catering path, room-night obligations, and outside-vendor fees — so missing costs surface before a deposit, not after.</li>
            <li className="rounded-xl bg-white p-5"><strong className="text-[#1f1f1f]">The $300 credit, in dollars.</strong> If you buy the $300 Feasibility &amp; Action Plan first and sign an eligible planning contract within 30 days after the written plan is delivered, the full $300 is credited toward your CeremonyVerse planning fee. It does not pay resort, travel, or vendor charges.</li>
            <li className="rounded-xl bg-white p-5"><strong className="text-[#1f1f1f]">Responsibilities named before you pay.</strong> Your written proposal states who does what — CeremonyVerse/Mini, the Contracted On-Site Mexico Execution Team, the resort, each vendor, and your family — plus inclusions, exclusions, and payment milestones.</li>
            <li className="rounded-xl bg-white p-5"><strong className="text-[#1f1f1f]">No mystery rate.</strong> Published starting fees still apply ($4,000+ / $5,500+ / $8,000+; resort, travel &amp; vendor costs separate). Any Founding Family fee adjustment is either stated as an exact dollar amount in your written agreement before signing, or there is none — nothing is promised vaguely on a call.</li>
            <li className="rounded-xl bg-white p-5"><strong className="text-[#1f1f1f]">Media and reviews only with written permission.</strong> Your wedding, photographs, and reviews are featured only with your written consent, as stated in the agreement.</li>
          </ul>
          
          <Link href="/schedule/?from=pricing-founding-families" className="mt-6 inline-block font-semibold underline">Ask Mini to confirm whether a Founding Family place remains, and get the exact written offer</Link>
        </div>
      </section>

      <section id="mexico-concierge" className="bg-[#1f1f1f] px-6 py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#c5a059]">
              Destination wedding planning
            </p>
            <h2 className="mb-5 font-serif text-4xl font-semibold !text-[#f8f6f2] sm:text-5xl">
              Choose the level of planning and family support you need
            </h2>
            <p className="text-lg leading-8 text-white/75">
              Package details and starting fees are public so you can compare the scope. Your final CeremonyVerse
              proposal reflects the dates, destination, events, guest count, staffing, travel, complexity, and additions.
            </p>
            <p className="mt-5 font-semibold text-[#e8cf9d]">{mexicoAvailabilityMessage}</p>
          </div>


          <article id="feasibility-plan" className="mb-10 rounded-3xl border border-[#c5a059]/50 bg-[#c5a059]/10 p-7 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] !text-[#c5a059]">Paid starting plan</p>
                <h3 className="mt-3 font-serif text-3xl font-semibold !text-[#f8f6f2] sm:text-4xl">
                  {destinationFeasibilityPlan.name}
                </h3>
                <p className="mt-4 font-serif text-5xl font-semibold !text-white">{destinationFeasibilityPlan.priceLabel}</p>
              </div>
              <div>
                <p className="leading-7 !text-[#e7ded3]">{destinationFeasibilityPlan.bestFor}</p>
                <ul className="mt-5 grid gap-3 text-sm leading-6 !text-[#e7ded3] sm:grid-cols-2">
                  {destinationFeasibilityPlan.includes.slice(0, 4).map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="!text-[#c5a059]">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm leading-6 !text-[#e8cf9d]">{destinationFeasibilityCredit}</p>
                <div className="mt-4 rounded-xl border border-[#c5a059]/30 bg-white/10 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] !text-[#c5a059]">Who this is for</p>
                  <p className="mt-1 text-sm leading-6 !text-[#e7ded3]">Choose $300 if you already have proposals or a budget question and need a written decision plan — 60-min session, up to two proposals reviewed, action brief + 20-min follow-up.</p>
                </div>
                <div className="mt-4 rounded-xl border border-[#c5a059]/25 bg-black/25 p-4" data-onboarding-flow="feasibility-300">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] !text-[#c5a059]">How instant onboarding works</p>
                  <ol className="mt-2 grid gap-2 text-xs leading-5 !text-[#e7ded3] sm:grid-cols-3">
                    <li><strong className="!text-white">1. Pay / Reserve:</strong> Lock in your $300 spot via Stripe.</li>
                    <li><strong className="!text-white">2. Upload / Share Resort Quote:</strong> Send up to 2 quotes by email or intake link.</li>
                    <li><strong className="!text-white">3. 48-Hour Kickoff:</strong> Written scope confirmation &amp; working-session dates sent.</li>
                  </ol>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {feasibilityCta.external ? (
                    <a
                      href={feasibilityCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex rounded-full bg-[#c5a059] px-6 py-3 text-sm font-semibold !text-[#1f1f1f]"
                    >
                      Start Now — Reserve Spot ($300)
                    </a>
                  ) : (
                    <Link
                      href={feasibilityCta.href}
                      className="inline-flex rounded-full bg-[#c5a059] px-6 py-3 text-sm font-semibold !text-[#1f1f1f]"
                    >
                      Start Now — Reserve Spot ($300)
                    </Link>
                  )}
                  <Link
                    href="/schedule/?from=pricing-feasibility-consultation"
                    className="inline-flex rounded-full border border-white/60 px-6 py-3 text-sm font-semibold !text-white hover:bg-white/10"
                  >
                    Book Free 30-Minute Consultation
                  </Link>
                  <Link
                    href={destinationFeasibilityPlan.href}
                    className="text-xs font-semibold !text-[#e8cf9d] underline underline-offset-4"
                  >
                    See full $300 deliverables
                  </Link>
                </div>
                <p className="mt-3 text-xs leading-5 !text-white/60">100% 30-day credit guarantee · Replies within 24 hours · Secure Stripe checkout</p>
              </div>
            </div>
          </article>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {mexicoPackages.map((tier) => (
              <article key={tier.name} className="flex flex-col rounded-2xl border border-white/15 bg-white/5 p-8 text-white">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] !text-[#c5a059]">{tier.category}</p>
                <h3 className="cv-package-title !text-[#f8f6f2]">{tier.name}</h3>
                {tier.priceLabel ? <p className="mt-4 font-serif text-4xl font-semibold !text-white">{tier.priceLabel}</p> : null}
                <p className="my-5 text-sm font-semibold !text-[#e8cf9d]">{tier.timeline}</p>
                <p className="mb-2 text-sm font-semibold !text-[#e8cf9d]">{tier.bestFor}</p>
                <p className="mb-7 leading-7 !text-[#e7ded3]">{tier.description}</p>
                <h4 className="mb-3 font-semibold !text-[#f8f6f2]">Included</h4>
                <ul className="mb-7 space-y-3 text-sm leading-6 !text-[#e7ded3]">
                  {tier.includes.map((item) => (
                    <li key={item} className="flex gap-3"><span className="!text-[#c5a059]">✓</span><span className="!text-[#e7ded3]">{item}</span></li>
                  ))}
                </ul>
                <h4 className="mb-3 font-semibold !text-[#f8f6f2]">Not included</h4>
                <ul className="mb-8 flex-1 space-y-3 text-sm leading-6 !text-[#e7ded3]">
                  {tier.excludes.map((item) => (
                    <li key={item} className="flex gap-3"><span className="!text-[#e8cf9d]">—</span><span className="!text-[#e7ded3]">{item}</span></li>
                  ))}
                </ul>
                <Link href={tier.href} className="inline-flex justify-center rounded-full bg-[#c5a059] px-6 py-3.5 text-center text-sm font-semibold !text-[#1f1f1f]">
                  {tier.cta}
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-8 rounded-xl border border-[#c5a059]/40 bg-[#c5a059]/10 p-5 text-sm leading-6 !text-[#e8cf9d]">
            Family and guest coordination are included within the responsibilities shown for each planning package.
            Flights, rooms, transfers, and other independent provider charges remain separate unless expressly included
            in the signed proposal.
          </p>
          <p className="mt-8 text-sm leading-6 !text-white/65">{destinationPackagePricingNote}</p>
        </div>
      </section>

      <section id="sourcing" className="scroll-mt-40 px-6 py-20 sm:py-28">
        {/* Legacy anchor: keeps /pricing/#india-sourcing links (internal + external) working. */}
        <span id="india-sourcing" aria-hidden="true" />
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">
              India shopping concierge
            </p>
            <h2 className="mb-5 font-serif text-4xl font-semibold sm:text-5xl">
              India sourcing pricing
            </h2>
            <p className="text-lg leading-8 text-[#4d403a]">
              Select the level of research, live shopping, and order coordination your family needs.
              The same USD service tiers apply across the United States and Canada. Every tier is a flat
              sourcing/styling service fee only — garment cost is separate, paid direct to India at India prices.
              Products, stitching, carrier charges, insurance, import charges, brokerage, and alterations remain separate.
            </p>
          </div>
          <div className="mx-auto grid max-w-4xl gap-6 lg:grid-cols-2">
            {tiers.map((tier) => {
              const isQuickStartTier = tier.numericPrice === 150 || tier.numericPrice === 200
              const href =
                (tier as { href?: string }).href ??
                (tier.name === "Guided Family Sourcing"
                  ? buildCheckoutHref("f799", "pricing-guided-sourcing")
                  : tier.name === "Full Bridal Concierge"
                    ? buildCheckoutHref("f2499", "pricing-full-bridal-concierge")
                    : tier.name === "Bridal Lehenga Sourcing"
                      ? "https://buy.stripe.com/6oUeVcguu7yj27H6dPeUU06"
                      : "https://buy.stripe.com/28E4gydiiaKv7s10TveUU07")
              const label = isQuickStartTier
                ? `Start Now — Reserve Spot (${tier.price})`
                : ((tier as { cta?: string }).cta ??
                  (tier.name === "Guided Family Sourcing"
                    ? "Get Guided Family Sourcing — $799"
                    : "Get Full Bridal Concierge — $2,499"))
              const isExternal = (tier as { external?: boolean }).external || href.startsWith("https://")
              const consultationHref =
                tier.numericPrice === 150
                  ? "/schedule/?from=pricing-groom-150"
                  : "/schedule/?from=pricing-bridal-200"

              return (
                <article
                  key={tier.name}
                  className={`flex flex-col rounded-2xl border p-8 sm:p-9 ${
                    tier.featured
                      ? "border-[#7a6841] bg-[#f4eee4] shadow-xl"
                      : "border-[#e6dfd5] bg-white"
                  }`}
                >
                  {tier.featured && (
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">
                      Recommended starting point
                    </p>
                  )}
                  <h2 className="font-serif text-3xl font-semibold">{tier.name}</h2>
                  <p className="my-5 font-serif text-5xl font-semibold">{tier.price}</p>
                  <p className="mb-2 text-sm font-semibold text-[#7a6841]">{tier.bestFor}</p>
                  <p className="mb-7 leading-7 text-[#4d403a]">{tier.description}</p>

                  <h3 className="mb-3 font-semibold">Included</h3>
                  <ul className="mb-7 space-y-3 text-sm leading-6 text-[#4d403a]">
                    {tier.includes.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="text-[#365c45]" aria-hidden="true">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <h3 className="mb-3 font-semibold">Not included</h3>
                  <ul className="mb-8 flex-1 space-y-3 text-sm leading-6 text-[#4d403a]">
                    {tier.excludes.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="text-[#8b3f3f]" aria-hidden="true">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mb-4 rounded-xl border border-[#e6dfd5] bg-[#faf8f5] p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7a6841]">Who this is for</p>
                    <p className="mt-1 text-sm leading-6 text-[#4d403a]">
                      {tier.name === "Groom Outfit Sourcing" ? "Choose $150 for one groom outfit when outfit cost, stitching, and shipping will be handled separately."
                        : tier.name === "Bridal Lehenga Sourcing" ? "Choose $200 for one bridal lehenga with free jewelry recommendations; lehenga cost, stitching, and shipping are separate."
                        : tier.name === "Guided Family Sourcing" ? "Choose $799 for bride, groom, parents, and two siblings with live video review, measurements, and written approvals."
                        : "Choose $2,499 for bride, groom, bridal party, and family for three events with one organized process."}
                    </p>
                  </div>
                  {isQuickStartTier ? (
                    <div
                      className="mb-4 rounded-xl border border-[#d9cfbf] bg-[#f4eee4] p-4"
                      data-onboarding-flow={`sourcing-${tier.numericPrice}`}
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7a6841]">
                        3-step onboarding flow
                      </p>
                      <ol className="mt-2 space-y-1 text-xs leading-5 text-[#4d403a]">
                        <li><strong className="text-[#1f1f1f]">1. Pay / Reserve:</strong> Complete {tier.price} Stripe checkout.</li>
                        <li><strong className="text-[#1f1f1f]">2. Share Outfit Inspiration:</strong> Email or WhatsApp reference photos, budget, and dates.</li>
                        <li><strong className="text-[#1f1f1f]">3. 48-Hour Kickoff:</strong> Written brief &amp; live shopping dates confirmed.</li>
                      </ol>
                    </div>
                  ) : null}
                  <div className="flex flex-col gap-2.5">
                    {isExternal ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-[#7a6841] px-6 py-3.5 text-center text-sm font-semibold text-white">
                        {label}
                      </a>
                    ) : (
                      <Link href={href} className="inline-flex items-center justify-center rounded-full bg-[#7a6841] px-6 py-3.5 text-center text-sm font-semibold text-white">
                        {label}
                      </Link>
                    )}
                    {isQuickStartTier ? (
                      <Link
                        href={consultationHref}
                        className="inline-flex items-center justify-center rounded-full border border-[#7a6841] bg-white px-6 py-3 text-center text-sm font-semibold text-[#7a6841] transition hover:bg-[#7a6841] hover:text-white"
                      >
                        Book Free 30-Minute Consultation
                      </Link>
                    ) : null}
                  </div>
                  <p className="mt-3 text-center text-xs leading-5 text-[#6a5b52]">Replies within 24 hours · Secure Stripe checkout</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>
      <section className="bg-[#f4eee4] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">After working together</p>
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">What you actually receive</h2>
            <p className="mt-4 text-sm leading-6 text-[#4d403a]">No “stress-free wedding” promise — just concrete deliverables you can use with your family, resort, and vendors. Examples are shown only with written permission once client work completes.</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <article className="rounded-2xl border border-[#d9cfbf] bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">After $300 plan</p>
              <h3 className="mt-2 font-semibold">Written decision brief</h3>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-[#4d403a]">
                <li>• Two guest-count / budget scenarios normalized</li>
                <li>• Missing proposal answers and cost gaps listed</li>
                <li>• Decision owners and next questions to ask resorts</li>
                <li>• 20-min follow-up to clarify the brief</li>
              </ul>
            </article>
            <article className="rounded-2xl border border-[#d9cfbf] bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">After $799 Guided Family Sourcing</p>
              <h3 className="mt-2 font-semibold">Bride, groom, parents, and two siblings</h3>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-[#4d403a]">
                <li>• Written brief + 2–4 live video sessions</li>
                <li>• Measurements and written approvals on file</li>
                <li>• Available pre-shipping photos/video vs. approved reference</li>
                <li>• Carrier, tracking, and customs handoff documented</li>
              </ul>
            </article>
            <article className="rounded-2xl border border-[#d9cfbf] bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">After $2,499 Concierge</p>
              <h3 className="mt-2 font-semibold">Bride, groom, bridal party, and family for three events</h3>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-[#4d403a]">
                <li>• Same evidence checkpoints, centralized for bride, groom &amp; party</li>
                <li>• One CeremonyVerse contact for all measurements/approvals</li>
                <li>• Consolidated order and delivery buffer with tracking</li>
                <li>• Local alteration plan where appropriate</li>
              </ul>
            </article>
          </div>
          <p className="mt-6 text-center text-xs leading-5 text-[#6a5b52]">Resorts, vendors, carriers, and customs retain responsibility for what they quote and deliver — your proposal defines the scope explicitly. <a href="https://www.trustpilot.com/review/ceremonyverse.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#7a6841] underline">Independent reviews</a> are published on our claimed Trustpilot profile.</p>
        </div>
      </section>

      <section aria-label="Why Couples Switch to CeremonyVerse" className="bg-white px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">Why couples switch</p>
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">Why Couples Switch to CeremonyVerse</h2>
            <p className="mt-4 text-sm leading-6 text-[#4d403a]">Four boundaries families ask for before they move a proposal or an outfit order.</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-6">
              <h3 className="font-semibold text-[#1f1f1f]">Contract before payment</h3>
              <p className="mt-2 text-sm leading-6 text-[#4d403a]">Written scope, fees, milestones, inclusions, and exclusions are shared before checkout. No payment window opens until you approve the scope.</p>
            </article>
            <article className="rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-6">
              <h3 className="font-semibold text-[#1f1f1f]">Zero hidden room-block markups</h3>
              <p className="mt-2 text-sm leading-6 text-[#4d403a]">$150, $200, $799, and $2,499 are flat service fees. Resort, travel, production, and vendor costs are itemized outside — no percentage commission or hidden room-block markup.</p>
            </article>
            <article className="rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-6">
              <h3 className="font-semibold text-[#1f1f1f]">Line-item resort audits first</h3>
              <p className="mt-2 text-sm leading-6 text-[#4d403a]">The optional $300 Feasibility &amp; Action Plan audits up to two current resort proposals line by line. The full $300 is credited within 30 days toward an eligible CeremonyVerse planning contract.</p>
            </article>
            <article className="rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-6">
              <h3 className="font-semibold text-[#1f1f1f]">24-hour reply guarantee</h3>
              <p className="mt-2 text-sm leading-6 text-[#4d403a]">Every paid plan includes replies within 24 hours, and your first 30-minute consultation is free — no payment or contract required for the call.</p>
            </article>
          </div>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/schedule/?from=pricing-why-switch" className="inline-flex justify-center rounded-full bg-[#7a6841] px-7 py-3 text-sm font-semibold text-white">Schedule a Free 30-Minute Call</Link>
            <Link href="/pricing/#mexico-concierge" className="inline-flex justify-center rounded-full border border-[#7a6841] px-7 py-3 text-sm font-semibold text-[#7a6841]">Compare Packages</Link>
          </div>
        </div>
      </section>


      <section aria-label="What&apos;s Actually Included: Travel-Only Agency vs. CeremonyVerse" className="bg-[#faf8f5] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">Transparency before you pay</p>
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">What&apos;s Actually Included: Travel-Only Agency vs. CeremonyVerse</h2>
            <p className="mt-4 text-sm leading-6 text-[#4d403a]">Most “free” agencies are paid by the resort. This table shows what that covers — and what you still have to hire separately.</p>
          </div>
          <div className="mt-10 overflow-hidden rounded-2xl border border-[#e6dfd5] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#1f1f1f] text-white">
                    <th className="p-4 font-semibold">Feature</th>
                    <th className="p-4 font-semibold text-center">“Free” Travel-Only Agency</th>
                    <th className="p-4 font-semibold text-center bg-[#7a6841]">CeremonyVerse</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e6dfd5]">
                  <tr className="bg-white">
                    <th className="p-4 font-semibold text-[#1f1f1f]">Resort shortlist &amp; room-block negotiations</th>
                    <td className="p-4 text-center text-[#4d403a]">Included (paid via resort commission)</td>
                    <td className="p-4 text-center font-medium text-[#1f1f1f] bg-[#f4eee4]">Included (plus outside-vendor &amp; hidden-fee audit first)</td>
                  </tr>
                  <tr className="bg-[#faf8f5]">
                    <th className="p-4 font-semibold text-[#1f1f1f]">Guest room &amp; flight/transfer tracking</th>
                    <td className="p-4 text-center text-[#4d403a]">Included (via ticketed portal)</td>
                    <td className="p-4 text-center font-medium text-[#1f1f1f] bg-[#f4eee4]">Included (direct 24-hour reply SLA)</td>
                  </tr>
                  <tr className="bg-white">
                    <th className="p-4 font-semibold text-[#1f1f1f]">Full contract shown before paying a deposit</th>
                    <td className="p-4 text-center text-[#4d403a]">Often requires $500 deposit first</td>
                    <td className="p-4 text-center font-medium text-[#1f1f1f] bg-[#f4eee4]">Always shared upfront before $1 is paid</td>
                  </tr>
                  <tr className="bg-[#faf8f5]">
                    <th className="p-4 font-semibold text-[#1f1f1f]">Hidden AV, mandap &amp; outside-vendor audit</th>
                    <td className="p-4 text-center text-[#4d403a]">Often discovered after signing</td>
                    <td className="p-4 text-center font-medium text-[#1f1f1f] bg-[#f4eee4]">Audited upfront in our $300 Feasibility Plan (100% credited in 30 days)</td>
                  </tr>
                  <tr className="bg-white">
                    <th className="p-4 font-semibold text-[#1f1f1f]">Ceremony timelines, decor &amp; vendor contracts</th>
                    <td className="p-4 text-center text-[#4d403a]">Not included ($4,500–$10,000+ extra hire)</td>
                    <td className="p-4 text-center font-medium text-[#1f1f1f] bg-[#f4eee4]">Included in Full Planning ($4,000+ / $5,500+ / $8,000+)</td>
                  </tr>
                  <tr className="bg-[#faf8f5]">
                    <th className="p-4 font-semibold text-[#1f1f1f]">Jain / satvik / Indian catering specs</th>
                    <td className="p-4 text-center text-[#4d403a]">Resort-dependent</td>
                    <td className="p-4 text-center font-medium text-[#1f1f1f] bg-[#f4eee4]">Written prep &amp; menu verification before signing</td>
                  </tr>
                  <tr className="bg-white">
                    <th className="p-4 font-semibold text-[#1f1f1f]">Custom India outfit sourcing &amp; US shipping</th>
                    <td className="p-4 text-center text-[#4d403a]">Not included</td>
                    <td className="p-4 text-center font-medium text-[#1f1f1f] bg-[#f4eee4]">Included via $150 Groom Outfit Sourcing, $200 Bridal Lehenga Sourcing, $799 Guided Family Sourcing, or $2,499 Full Bridal Concierge</td>
                  </tr>
                  <tr className="bg-[#faf8f5]">
                    <th className="p-4 font-semibold text-[#1f1f1f]">Contracted On-Site Mexico Execution Team</th>
                    <td className="p-4 text-center text-[#4d403a]">Separate external planner required</td>
                    <td className="p-4 text-center font-medium text-[#1f1f1f] bg-[#f4eee4]">On-site in Mexico under your written scope, coordinated with Mini</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="border-t border-[#e6dfd5] bg-[#f4eee4] p-5">
              <p className="text-sm leading-6 text-[#4d403a]"><strong className="text-[#1f1f1f]">Takeaway:</strong> Most ‘free’ destination wedding agencies only handle hotel rooms and guest travel—meaning you still have to hire a separate $4,500–$10,000+ wedding planner. CeremonyVerse gives you transparent, contract-first pricing for feasibility, cultural planning, Mexico execution, and India outfit sourcing under one roof.</p>
            </div>
          </div>
        </div>
      </section>

<div className="bg-[#1f1f1f] px-6 py-12"><div className="mx-auto max-w-6xl">          <section className="mb-10 rounded-3xl border border-white/15 bg-white/5 p-7 sm:p-9">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] !text-[#c5a059]">Choose your next conversation</p>
              <h3 className="mt-3 font-serif text-3xl font-semibold !text-[#f8f6f2]">Start with the decision you have in front of you</h3>
              <p className="mt-4 leading-7 !text-[#e7ded3]">These routes help you select the right conversation. They do not replace a wedding-specific written scope, proposal, or third-party quote.</p>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {planningDecisionRoutes.map((route) => (
                <article key={route.title} className="flex flex-col rounded-2xl border border-white/15 bg-[#1f1f1f] p-6">
                  <h4 className="font-serif text-2xl font-semibold !text-[#f8f6f2]">{route.title}</h4>
                  <p className="mt-3 text-sm font-semibold !text-[#e8cf9d]">{route.next}</p>
                  <p className="mt-4 flex-1 text-sm leading-6 !text-[#e7ded3]">{route.description}</p>
                  <Link href={route.href} className="mt-6 inline-flex self-start font-semibold !text-[#e8cf9d] underline underline-offset-4">Choose this next step</Link>
                </article>
              ))}
            </div>
          </section>
</div></div>
      <FeasibilityBriefPreview />

      <section className="bg-white px-6 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">
              Every quote separates the costs
            </p>
            <h2 className="mb-6 font-serif text-4xl font-semibold sm:text-5xl">
              What you pay outside the service fee
            </h2>
            <p className="mb-7 text-lg leading-8 text-[#4d403a]">
              These amounts depend on the item and shipment. Your quote separates them so you can
              review the service fee and outside costs before approving paid work.
            </p>
            <div className="space-y-4">
              {[
                ["Products", "The approved outfit, jewelry, gift, or ceremony-item price from the selected vendor."],
                ["Tracked shipping", "Current carrier cost based on weight, dimensions, declared value, destination, service level, and available tracking."],
                ["U.S. customs", "Any duty, government fee, or carrier clearance charge actually assessed; estimates are not guarantees."],
                ["Canada customs and taxes", "Any duty, GST/HST, applicable provincial tax, brokerage, disbursement, or related import charge actually assessed."],
                ["Local alterations", "If needed, unless your signed service terms specifically provide an alteration allowance."],
              ].map(([title, description]) => (
                <div key={title} className="rounded-xl border border-[#e6dfd5] bg-[#faf8f5] p-5">
                  <h3 className="mb-2 font-semibold">{title}</h3>
                  <p className="text-sm leading-6 text-[#4d403a]">{description}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-2xl bg-[#1f1f1f] p-8 text-white sm:p-10">
            <h2 className="mb-5 font-serif text-3xl font-semibold !text-[#f8f6f2]">Before any paid work starts</h2>
            <ul className="space-y-5 text-sm leading-6 text-white/80">
              <li className="!text-white/80">You receive a written description of the selected tier or custom scope.</li>
              <li className="!text-white/80">You see which costs are fixed, estimated, or dependent on later selection.</li>
              <li className="!text-white/80">You review payment milestones, cancellation terms, and covered remedies.</li>
              <li className="!text-white/80">You can ask questions before signing or paying.</li>
            </ul>
            <Link href="/terms/" className="mt-8 inline-flex font-semibold !text-[#e8cf9d] underline underline-offset-4">
              Review website terms
            </Link>
            <Link href="/planning-tools/" className="mt-4 block font-semibold !text-[#e8cf9d] underline underline-offset-4">
              Calculate U.S. or Canada landed cost
            </Link>
          </aside>
        </div>
      </section>

      <section aria-label="Frequently Asked Questions: How CeremonyVerse Protects You" className="bg-white px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">How we protect you</p>
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">Frequently Asked Questions: How CeremonyVerse Protects You</h2>
            <p className="mt-4 text-sm leading-6 text-[#4d403a]">Contract-first, flat-fee answers before you pay a deposit.</p>
          </div>
          <div className="mt-10 space-y-4">
            {protectsFaqItems.map((item) => (
              <details key={item.question} className="rounded-xl border border-[#e6dfd5] bg-[#faf8f5] p-6">
                <summary className="cursor-pointer font-semibold text-[#1f1f1f]">{item.question}</summary>
                <p className="mt-4 leading-relaxed text-[#4d403a]">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">Pricing FAQ</p>
            <h2 className="font-serif text-4xl font-semibold sm:text-5xl">Clear answers before you pay</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {faqItems.map((faq) => (
              <article key={faq.question} className="rounded-2xl border border-[#e6dfd5] bg-white p-8">
                <h3 className="mb-4 font-serif text-2xl font-semibold">{faq.question}</h3>
                <p className="leading-7 text-[#4d403a]">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#7a6841] px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-5 font-serif text-4xl font-semibold !text-white sm:text-5xl">Your first 30-minute consultation is free</h2>
          <p className="mb-4 text-lg leading-8 text-white/85">
            We&apos;ll review your dates, location, items, quantities, and budget, then tell you which India
            sourcing tier, $300 feasibility plan, or destination-planning package is appropriate. No payment or
            contract is required for the call; any paid next step is presented separately in writing.
          </p>
          <div className="mx-auto mb-6 max-w-2xl rounded-2xl border border-white/20 bg-white/10 p-4 text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f0dfbd]">What happens after you book</p>
            <ol className="mt-3 space-y-1.5 text-sm leading-6 text-white/90">
              <li>1. Instant Google Calendar confirmation with video link</li>
              <li>2. We review your destination, dates, guest count, and notes before the call</li>
              <li>3. 30-minute call — you leave with the right next step clearly named</li>
            </ol>
            <p className="mt-3 text-xs leading-5 text-white/70">Replies within 24 hours · bhamini@ceremonyverse.com · WhatsApp / call +1 (215) 341-9990</p>
          </div>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/schedule/?from=pricing" className="inline-flex rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#1f1f1f]">
              Request a Free 30-Minute Consultation
            </Link>
            <ChatWithMinisAssistantButton variant="light" source="pricing-final" className="px-8 py-4" />
          </div>
          <p className="mt-4 text-xs leading-5 text-white/70">Prefer WhatsApp? <a href="https://wa.me/12153419990" className="underline">Message Mini</a> — replies within 24 hours</p>
        </div>
      </section>
      <WeddingBudgetExamples />
    </main>
  )
}

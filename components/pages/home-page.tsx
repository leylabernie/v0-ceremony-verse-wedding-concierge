import { buildFaqSchema, buildServiceSchema, JsonLd } from "@/lib/seo"
import Image from "next/image"
import Link from "next/link"
import { destinationPackagePricingNote, mexicoAvailabilityMessage, mexicoPackages } from "@/lib/mexico-packages"
import { destinationFeasibilityPlan } from "@/lib/destination-feasibility-plan"
// Design: Editorial Proof, Not Pageantry. Preserve the existing charcoal, parchment,
// antique-gold, serif-led CeremonyVerse visual system while helping a prospective bride
// picture the wedding weekend before she is asked to evaluate the planning scope.

const calculatorTools = [
  {
    title: "Budget Calculator",
    description: "Separate event costs from family travel, test the target, and see which cost areas are still missing.",
    href: "/planning-tools/budget-tracker/",
    cta: "Calculate My Budget",
  },
  {
    title: "Resort Strategy Matcher",
    description: "Share your guest count, elder-mobility needs, cultural events, and dietary requirements for a personalized resort-planning starting point.",
    href: "/planning-tools/strategy-matcher/",
    cta: "Build My Resort Strategy",
  },
  {
    title: "Guest List Manager",
    description: "Track households, family sides, RSVP status, party size, and event-by-event invitations in your browser.",
    href: "/planning-tools/guest-list/",
    cta: "Manage My Guest List",
  },
  {
    title: "India Shipping & Customs Guide",
    description: "Review practical U.S. and Canada shipping, customs, and duties considerations for wedding outfits sourced from India.",
    href: "/blog/shipping-indian-wedding-outfits-usa-customs-duties/",
    cta: "Read the Shipping Guide",
  },
]

const destinationHighlights = [
  {
    name: "Cancún",
    href: "/destinations/cancun-indian-wedding/",
    description: "Compare airport access, resort areas, multi-event spaces, food, room blocks, vendor rules, and weather backup.",
  },
  {
    name: "Riviera Maya",
    href: "/destinations/riviera-maya-indian-wedding/",
    description: "Compare airport choice, transfer distance, resort layout, guest mobility, venue variety, production, and complete cost.",
  },
  {
    name: "Los Cabos",
    href: "/destinations/los-cabos-indian-wedding/",
    description: "Compare SJD access, regional location, venue format, guest movement, food, vendors, production, room blocks, and weather backup.",
  },
  {
    name: "Jamaica",
    href: "/destinations/jamaica-indian-wedding/",
    description: "Compare resort location, airport choice, cultural and food requirements, multi-event spaces, room blocks, and the destination team.",
  },
  {
    name: "Punta Cana",
    href: "/destinations/punta-cana-indian-wedding/",
    description: "Compare PUJ access, guest-entry steps, resorts, cultural and food execution, local vendors, room blocks, and weather planning.",
  },
]

const servicePillars = [
  {
    label: "Destination wedding planning",
    title: "Family coordination with local planning and execution",
    description:
      "Plan a Gujarati or Hindu destination celebration across Mexico, Jamaica, or Punta Cana through a private scope built around your resort, events, guest count, and priorities.",
    features: [
      "Planning support defined from the beginning",
      "Multi-day timelines and on-site event management",
      "Family and guest coordination included at the selected planning-package level",
    ],
    href: "/destination-wedding-planning/",
    cta: "Explore Destination Planning",
  },
  {
    label: "Optional India wedding-outfit sourcing",
    title: "India Sourcing From $150",
    description:
      "Groom Outfit Sourcing $150 (one groom outfit), Bridal Lehenga Sourcing $200 (one lehenga + free jewelry recommendations), Guided Family Sourcing $799 (bride, groom, parents + two siblings), and Full Bridal Concierge $2,499 (bride, groom, bridal party + family for three events); products, stitching, shipping, and import charges are separate.",
    features: [
      "A written style, ceremony, and budget brief",
      "Two to four live video shopping sessions",
      "Measurements, written approvals, available pre-shipping review, and delivery support",
    ],
    href: "/buy-indian-wedding-outfits-from-india/",
    cta: "Explore India Shopping",
  },
]

const faqs = [
  {
    question: "Does CeremonyVerse plan weddings?",
    answer:
      "Yes. CeremonyVerse offers destination-wedding planning and support for Gujarati and Hindu celebrations across Mexico, Jamaica, and Punta Cana, including mandap setups, baraat logistics, and written satvik and Jain catering confirmations. The private written proposal defines the planning, on-site, family-support, guest, and optional India-sourcing services selected for the wedding.",
  },
  {
    question: "What happens during the free consultation?",
    answer:
      "We review your destination, dates or timeframe, estimated guest count, event plan, budget scope, and the decisions that are currently unclear. The first 30-minute consultation requires no payment or contract.",
  },
  {
    question: "What is included in the $300 Feasibility & Action Plan?",
    answer:
      "The optional $300 Destination Wedding Feasibility & Action Plan stress-tests your guest count, room-block exposure, resort contract minimums, and multi-day catering assumptions against up to two current proposals in writing before you commit to full planning. Signing an eligible CeremonyVerse destination-planning contract within 30 days of written plan delivery credits the full $300 toward the planning service fee.",
  },
  {
    question: "Who handles the work in Mexico, Jamaica, or Punta Cana?",
    answer:
      "CeremonyVerse is the family-facing coordinator. The contracted destination team handles the local planning and on-site scope listed in your private proposal, while resorts and qualified providers control their own bookings and payments.",
  },
  {
    question: "Can India wedding-outfit sourcing be added?",
    answer:
      "Yes. India sourcing is an optional separate service—$150 Groom Outfit Sourcing, $200 Bridal Lehenga Sourcing (+ free jewelry recommendations), $799 Guided Family Sourcing, or $2,499 Full Bridal Concierge (details at /pricing/#sourcing)—for bridalwear, groomwear, wedding-party outfits, and approved accessories. Each tier is a flat sourcing/styling service fee only — garment cost is separate, paid direct to India at India prices. Destination planning stands on its own: planning starts at $4,000+ Event Coordination, $5,500+ Partial Planning, and $8,000+ Full Planning & Design, with resort, travel & vendor costs separate, and any sourcing scope shown separately in writing.",
  },
  {
    question: "What can I expect when planning with CeremonyVerse?",
    answer:
      "You work directly with Mini to organize your resort questions, ceremony plans, guest arrangements, and budget decisions. Her firsthand family-wedding experience informs the questions she asks. Your written proposal identifies the work included, planning fees, and destination-team responsibilities. Start with a free 30-minute consultation to discuss whether the service fits your wedding.",
  },
  {
    question: "Are the photos on this site from real CeremonyVerse weddings?",
    answer:
      "Event photography shows Mini's family destination wedding in Mexico — the wedding that inspired CeremonyVerse. Founding Family celebrations may be featured with each family's written permission.",
  },
  {
    question: "Can a resort accommodate Jain or satvik catering?",
    answer:
      "It depends on the resort kitchen and its written policies. Ask for dish-by-dish confirmation of Jain requirements (including no root vegetables), satvik requirements (including no onion or garlic), cookware and cross-contact handling, and who is responsible for preparing and serving the meals before signing.",
  },
  {
    question: "What is a sample budget for a 100–150 guest destination wedding?",
    answer:
      "CeremonyVerse's illustrative sample budgets are $66,700 for 100 guests and $81,075 for 150 guests, including a 15% reserve. They are planning examples, not resort quotes or guarantees; current dates, resort terms, events, travel, and guest-payment assumptions change the actual total.",
  },
  {
    question: "Can we hold a Havan with an open flame at the resort?",
    answer:
      "Do not assume an open-flame Havan is permitted. Get the resort's written approval for the exact flame or fire-pit format, location, officiant or vendor, safety requirements, permits, weather backup, and any fees before booking or promising the ceremony to guests.",
  },
]

const startingRoutes = [
  {
    step: "00",
    question: "Start here — read the complete guide",
    answer: "The full NRI Gujarati wedding planning guide: destinations, costs, ceremonies, India outfit sourcing, US customs, and the questions to ask before signing a resort proposal. Written by Mini from her firsthand family-wedding experience.",
    href: "/nri-gujarati-wedding-planning-guide/",
    cta: "Read the complete guide",
  },
  {
    step: "01",
    question: "Parents with questions about a destination wedding",
    answer: "A separate guide for NRI Gujarati parents: the family-side concerns, expectations, and the destination-wedding decisions parents weigh before saying yes.",
    href: "/nri-gujarati-parents-guide-destination-wedding/",
    cta: "Read the parents guide",
  },
  {
    step: "02",
    question: "We want the full month-by-month plan",
    answer: "A 12-month NRI Gujarati wedding timeline covering bookings, wardrobes, ceremonies, and travel — month by month, in order.",
    href: "/nri-gujarati-wedding-timeline-12-months/",
    cta: "See the 12-month timeline",
  },
  {
    step: "03",
    question: "We are still choosing a destination",
    answer: "Compare guest travel, event flow, room-block risk, cultural requirements, and weather backup before a resort photo makes the decision for you.",
    href: "/destinations/",
    cta: "Compare destinations",
  },
  {
    step: "04",
    question: "We have dates or resort proposals in hand",
    answer: "Bring the questions that feel unclear. The first conversation helps separate what needs a written answer from what can wait.",
    href: "/before-signing-indian-wedding-resort-proposal/",
    cta: "See the 5 decision questions",
  },
  {
    step: "05",
    question: "We want the plan to feel calmer now",
    answer: "Turn guest count, event flow, budget assumptions, travel obligations, and existing quotes into a clear next-step action brief.",
    href: destinationFeasibilityPlan.href,
    cta: "See the $300 action plan",
  },
]

const homeServiceSchema = buildServiceSchema({
  name: "Gujarati & Hindu Destination Wedding Planning & India Outfit Sourcing",
  description:
    "Gujarati and Hindu destination-wedding planning across Mexico, Jamaica, and Punta Cana for U.S. and Canadian families, starting with a free 30-minute consultation and optional $300 Feasibility & Action Plan, plus separate flat-fee India wedding-outfit sourcing tiers from $150 to $2,499.",
  url: "/",
  image: "/images/proof/family-destination-baarat.webp",
  category: "Destination Wedding Planning & India Outfit Sourcing",
  areaServed: [
    "United States",
    "Canada",
    "Mexico",
    "Jamaica",
    "Punta Cana, Dominican Republic",
  ],
  offers: [
    {
      name: "Free 30-Minute Consultation",
      price: 0,
      description:
        "Review your destination, timeframe, estimated guest count, event plan, budget scope, and open questions. Requires no payment or contract.",
      url: "/schedule/",
    },
    {
      name: destinationFeasibilityPlan.name,
      price: destinationFeasibilityPlan.price,
      description: destinationFeasibilityPlan.description,
      url: destinationFeasibilityPlan.href,
    },
    ...mexicoPackages
      .filter((tier): tier is typeof tier & { numericPrice: number } => typeof tier.numericPrice === "number")
      .map((tier) => ({
        name: tier.name,
        price: tier.numericPrice,
        description: tier.description,
        url: "/pricing/",
        isStartingPrice: true,
      })),
    {
      name: "Groom Outfit Sourcing",
      price: 150,
      description:
        "One groom outfit sourced from India with live video review, measurements, approvals, and delivery support. Products, stitching, shipping, and import charges are separate.",
      url: "/pricing/#sourcing",
    },
    {
      name: "Bridal Lehenga Sourcing",
      price: 200,
      description:
        "One bridal lehenga sourced from India with free jewelry recommendations, live video review, measurements, approvals, and delivery support. Products, stitching, shipping, and import charges are separate.",
      url: "/pricing/#sourcing",
    },
    {
      name: "Guided Family Sourcing",
      price: 799,
      description:
        "India wedding-outfit sourcing for bride, groom, parents, and two siblings with live video review, measurements, approvals, and delivery support. Products, stitching, shipping, and import charges are separate.",
      url: "/pricing/#sourcing",
    },
    {
      name: "Full Bridal Concierge",
      price: 2499,
      description:
        "End-to-end India outfit sourcing for bride, groom, bridal party, and family for three events. Products, stitching, shipping, and import charges are separate.",
      url: "/pricing/#sourcing",
    },
  ],
})

export function HomePage() {
  return (
    <main className="bg-[#faf8f5] text-[#1f1f1f]">
      <JsonLd id="home-faq" data={buildFaqSchema(faqs)} />
      <JsonLd id="home-service" data={homeServiceSchema} />
      <section className="relative min-h-[680px] overflow-hidden">
        <Image
          src="/images/proof/family-destination-baarat.webp"
          alt="Baraat celebration at a family destination wedding in Mexico"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[62%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/30" />
        <div className="relative z-10 mx-auto flex min-h-[680px] max-w-7xl items-start px-4 py-6 min-[375px]:px-6 min-[375px]:py-8 sm:items-center sm:px-8 sm:py-20 lg:px-12">
          <div className="max-w-3xl text-white">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#e8cf9d] min-[375px]:mb-4">
              Mexico, Jamaica &amp; Punta Cana · Serving families across the United States &amp; Canada
            </p>
            <h1 className="mb-3 font-serif text-[28px] font-semibold leading-[1.04] min-[375px]:mb-5 min-[375px]:text-4xl sm:text-5xl lg:text-6xl">
              Your Dream Indian Destination Wedding, Thoughtfully Planned.
            </h1>
            <p className="mb-6 max-w-2xl text-base leading-7 text-white/85 min-[375px]:mb-7 sm:text-lg sm:leading-8">
              Personalized Gujarati &amp; Hindu celebrations in Mexico &amp; the Caribbean, planned with cultural
              understanding and a trusted local execution team — so your family can celebrate without decoding
              resort contracts alone.
            </p>
            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-row">
              <Link
                href="/schedule/?from=homepage-hero"
                className="inline-flex items-center justify-center rounded-full bg-[#c5a059] px-2 py-2.5 text-center text-sm font-semibold leading-5 text-[#1f1f1f] transition hover:bg-[#d6bb7d] min-[375px]:px-4 min-[375px]:py-3 sm:px-7 sm:py-4"
              >
                Book Your Free 30-Minute Consultation
              </Link>
              <Link
                href="/real-weddings/"
                className="inline-flex items-center justify-center rounded-full border border-white/60 px-2 py-2.5 text-center text-sm font-semibold leading-5 text-white transition hover:bg-white/10 min-[375px]:px-4 min-[375px]:py-3 sm:px-7 sm:py-4"
              >
                See Real Wedding Experiences
              </Link>
            </div>
            <div className="mt-4 grid gap-2 rounded-2xl border border-white/15 bg-black/35 p-3.5 text-xs leading-5 text-white/85 backdrop-blur-sm sm:grid-cols-3 sm:gap-4">
              <p><span className="font-semibold text-[#e8cf9d]">3 Documented Mexico Family Weddings:</span> Hard Rock Cancún 2019 · Generations Riviera Maya 2023 · Royalton 2024</p>
              <p><span className="font-semibold text-[#e8cf9d]">Registered Seller of Travel:</span> FL FST ST15578 · CA 2090937-50 · WA 603189022</p>
              <p><span className="font-semibold text-[#e8cf9d]">Optional $300 Deep-Dive:</span> written proposal review — 100% credited toward planning if you sign within 30 days</p>
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
              Mini planned three multi-day family destination weddings in Mexico — at Hard Rock Hotel Cancún, Generations Riviera Maya, and Royalton — with written satvik &amp; Jain catering confirmations. That founder experience informs every written question we ask your resort, while a contracted local team runs the events on site under your written scope.
            </p>
            <p className="mt-3 text-xs leading-5 text-white/70">Replies within 24 hours · Consultation hours: Mon–Fri after 5pm ET, Sat–Sun after 12pm ET</p>
            <div className="mt-5 rounded-2xl border border-white/15 bg-black/30 p-4 backdrop-blur-sm sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e8cf9d]">What CeremonyVerse does — and does not do</p>
              <div className="mt-3 grid gap-3 text-xs leading-5 text-white/85 sm:grid-cols-2 sm:text-sm sm:leading-6">
                <p><span className="font-semibold text-white">We do:</span> compare proposals, identify missing costs, coordinate family decisions, manage the agreed planning scope, and support the wedding-week handoff.</p>
                <p><span className="font-semibold text-white">We don’t:</span> replace the resort contract or guarantee third-party vendor performance, customs decisions, or final fit — your written proposal defines who is responsible for what.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-10" aria-label="Optional $300 feasibility deep-dive">
        <div className="mx-auto max-w-6xl rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-6 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">Optional deep-dive — not required to start</p>
          <div className="mt-3 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex-1">
              <h2 className="font-serif text-2xl font-semibold">Already have a resort proposal? Add the $300 Feasibility &amp; Action Plan when you want a written second look.</h2>
              <p className="mt-3 max-w-3xl leading-7 text-[#4d403a]">
                Starting here is free: book your 30-minute consultation first, with no payment or contract. The optional
                $300 plan is a deep-dive proposal review — up to two current resort proposals checked line by line for
                hidden fees, room-block exposure, and missing catering terms, delivered as a written action brief. The
                full $300 is credited toward an eligible CeremonyVerse planning contract signed within 30 days after the
                written plan is delivered.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3">
              <Link href="/schedule/?from=homepage-300-optional" className="inline-flex items-center justify-center rounded-full bg-[#7a6841] px-6 py-3 text-sm font-semibold text-white">Book Your Free 30-Minute Consultation</Link>
              <Link href={destinationFeasibilityPlan.href} className="inline-flex items-center justify-center rounded-full border border-[#7a6841] bg-white px-6 py-3 text-sm font-semibold text-[#7a6841]">See the Optional $300 Plan</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 pb-10" aria-label="Proof of competence: contracts, room blocks, and catering">
        <div className="mx-auto max-w-6xl">
          <p className="mb-1 text-center text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">Proof of competence, before you sign</p>
          <h2 className="mb-6 text-center font-serif text-2xl font-semibold">Resort contracts, room blocks &amp; Jain/Satvik catering — confirmed in writing</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <Link href="/resort-contract-checklist/" className="rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-6 transition hover:border-[#7a6841]">
              <h3 className="font-serif text-xl font-semibold">Resort contract, line by line</h3>
              <p className="mt-3 text-sm leading-6 text-[#4d403a]">Package inclusions, mandap &amp; Baraat terms, sound limits, weather backup, and outside-vendor fees — the terms to get in writing before a deposit.</p>
              <span className="mt-4 inline-block text-sm font-semibold text-[#7a6841] underline underline-offset-4">Review the contract checklist →</span>
            </Link>
            <Link href="/indian-wedding-room-block-mexico/" className="rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-6 transition hover:border-[#7a6841]">
              <h3 className="font-serif text-xl font-semibold">Room blocks without surprises</h3>
              <p className="mt-3 text-sm leading-6 text-[#4d403a]">Room-night obligations, attrition exposure, guest-count tiers, and cutoff dates checked against your actual guest list before you commit.</p>
              <span className="mt-4 inline-block text-sm font-semibold text-[#7a6841] underline underline-offset-4">See how room blocks are checked →</span>
            </Link>
            <Link href="/blog/jain-satvik-indian-wedding-food-mexico-resorts-checklist/" className="rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-6 transition hover:border-[#7a6841]">
              <h3 className="font-serif text-xl font-semibold">Jain &amp; Satvik catering, dish by dish</h3>
              <p className="mt-3 text-sm leading-6 text-[#4d403a]">Written confirmation of Jain (no root vegetables), satvik (no onion or garlic), prasad, and cookware requirements — agreed before signing, not assumed at the tasting.</p>
              <span className="mt-4 inline-block text-sm font-semibold text-[#7a6841] underline underline-offset-4">Read the catering checklist →</span>
            </Link>
          </div>
          <p className="mt-6 text-center text-sm leading-6 text-[#4d403a]">
            Who does this work?{" "}
            <Link href="/about/#wedding-planning-team" className="font-semibold text-[#7a6841] underline underline-offset-4">Meet Your Wedding Planning Team →</Link>
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-8">
        <div className="mx-auto max-w-6xl">
          <p className="mb-1 text-center text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">Start with your situation</p>
          <h2 className="mb-6 text-center font-serif text-2xl font-semibold">Three plain routes — pick the one that fits you now</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <Link href="/destinations/" className="rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-6 transition hover:border-[#7a6841]">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">Route 1</p>
              <h3 className="mt-2 font-serif text-xl font-semibold">We are choosing a destination</h3>
              <p className="mt-3 text-sm leading-6 text-[#4d403a]">Compare guest access, room blocks, event feasibility, complete host cost, food and culture, and execution across Mexico, Jamaica, and Punta Cana.</p>
              <span className="mt-4 inline-block text-sm font-semibold text-[#7a6841] underline underline-offset-4">Compare destinations →</span>
            </Link>
            <Link href="/destination-wedding-feasibility-plan/" className="rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-6 transition hover:border-[#7a6841]">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">Route 2</p>
              <h3 className="mt-2 font-serif text-xl font-semibold">We have a resort proposal</h3>
              <p className="mt-3 text-sm leading-6 text-[#4d403a]">Turn your guest count, budget, and up to two current proposals into a written $300 Feasibility &amp; Action Plan — credited to planning if you sign within 30 days.</p>
              <span className="mt-4 inline-block text-sm font-semibold text-[#7a6841] underline underline-offset-4">See the $300 plan →</span>
            </Link>
            <Link href="/pricing/#sourcing" className="rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-6 transition hover:border-[#7a6841]">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">Route 3</p>
              <h3 className="mt-2 font-serif text-xl font-semibold">We need India outfits</h3>
              <p className="mt-3 text-sm leading-6 text-[#4d403a]">4-tier India sourcing starting at $150 — $150 Groom Outfit, $200 Bridal Lehenga + free jewelry recommendations, $799 Guided Family Sourcing (bride, groom, parents + two siblings), and $2,499 Full Bridal Concierge (bride, groom, bridal party + family for three events).</p>
              <span className="mt-4 inline-block text-sm font-semibold text-[#7a6841] underline underline-offset-4">Explore India sourcing →</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-[#e6dfd5] bg-white px-6 py-6">
        <div className="mx-auto max-w-6xl">
          <p className="mb-5 text-center text-xs leading-5 text-[#6a5b52]">
            The Riviera Maya baraat that started CeremonyVerse — planned end to end by Mini for her own family.
          </p>
          <div className="grid gap-4 text-center text-sm text-[#4d403a] sm:grid-cols-4">
            <p>Mini, one family-facing contact</p>
            <p>Gujarati &amp; Hindu focus · satvik &amp; Jain catering confirmed in writing</p>
            <p>Registered Seller of Travel · FL, CA &amp; WA</p>
            <p>United States &amp; Canada family support</p>
          </div>
        </div>
      </section>

      <section className="bg-[#faf8f5] px-6 py-6">
        <div className="mx-auto max-w-6xl rounded-2xl border border-[#e6dfd5] bg-white p-6 sm:p-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">Proof &amp; trust</p>
              <h3 className="mt-2 font-serif text-xl font-semibold">Founder experience — not yet client weddings</h3>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#4d403a]">
                Photos and stories on this site show Mini&apos;s three family destination weddings in Mexico — Hard Rock Hotel Cancún (2019), Generations Riviera Maya (Feb 2023), and Royalton (2024) — the celebrations that inspired CeremonyVerse. They demonstrate how we ask resorts for written satvik &amp; Jain catering confirmations, outside-vendor and mandap fees, and weather backups. They are <span className="font-semibold">not CeremonyVerse client projects</span> and not testimonials. Our first five client weddings will be featured only with written permission. Until then, you can read our independent review profile:
              </p>
              <p className="mt-3 text-xs leading-5 text-[#6a5b52]">Prefer to talk first? <Link href="/schedule/?from=homepage-trust" className="font-semibold text-[#7a6841] underline underline-offset-4">Book a free 30-min consultation</Link> — no payment, replies within 24 hours.</p>
            </div>
            <a href="https://www.trustpilot.com/review/ceremonyverse.com" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#7a6841] px-6 py-3 text-sm font-semibold text-white hover:bg-[#6b5a36]">
              Read independent reviews on Trustpilot →
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-serif text-4xl">The family weddings behind CeremonyVerse</h2>
        <p className="my-5">These family celebrations inspired a more thoughtful way to plan.</p>
        <ul className="grid gap-4 sm:grid-cols-3">{['Hard Rock Hotel Cancún · 2019','Generations Riviera Maya · February 2023','Royalton · 2024'].map(wedding=><li key={wedding} className="rounded-xl border bg-white p-5">{wedding}</li>)}</ul>
        <Link href="/real-weddings/" className="mt-5 inline-block underline">Read about the family weddings</Link>
      </section>
      <section id="founding-families" className="bg-[#f4eee4] px-6 py-12"><div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">Plan directly with Mini</p>
        <h2 className="mt-3 font-serif text-3xl">Founding Families Program (5 Couples Only)</h2>
        <p className="my-4 max-w-4xl leading-7 text-[#4d403a]">
          <strong>Eligibility:</strong> the first five families who sign a destination-planning contract — Founding
          status is confirmed only in the signed written agreement. <strong>What is included:</strong> you work directly
          with Mini as your single family-facing contact; a written line-item audit of your resort proposal before you
          sign a resort contract; the full $300 Feasibility fee credited toward planning if you sign within 30 days of
          the written plan; and a written responsibility split naming who runs each event on site and locally. Any fee
          adjustment is stated as an exact amount in the agreement before signing — published starting fees are
          $4,000+ / $5,500+ / $8,000+, with resort, travel &amp; vendor costs separate.
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/pricing/#founding-families" className="font-semibold text-[#7a6841] underline underline-offset-4">Read the exact Founding Families terms</Link>
          <Link href="/schedule/" className="font-semibold text-[#7a6841] underline underline-offset-4">Ask Mini if a place remains</Link>
        </div>
      </div></section>
      <section className="border-b border-[#e6dfd5] bg-[#f4eee4] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">Free resources, no email wall</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">Steal our homework before you ever pay us</h2>
            <p className="mt-5 text-lg leading-8 text-[#4d403a]">
              The complete planning guide, the 12-month timeline, the parents&apos; guide, and the calculators — free, no email wall. If you never hire us, use them anyway. If you do hire us, you&apos;ll already know we do our homework.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {startingRoutes.map((route) => (
              <article key={route.step} className="flex min-h-full flex-col rounded-2xl border border-[#d9cfbf] bg-white p-7 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#7a6841]">{route.step}</p>
                <h3 className="mt-3 font-serif text-2xl font-semibold">{route.question}</h3>
                <p className="mt-4 flex-1 leading-7 text-[#4d403a]">{route.answer}</p>
                <Link href={route.href} className="mt-7 inline-flex self-start font-semibold text-[#7a6841] underline underline-offset-4 transition hover:text-[#5e4a40]">
                  {route.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">Start with the destination</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">Compare the location through the complete wedding plan</h2>
            <p className="mt-5 text-lg leading-8 text-[#4d403a]">Each destination guide covers guest access, room blocks, multi-event feasibility, cultural needs, food, production, weather backup, complete cost, and who handles each responsibility.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {destinationHighlights.map((destination) => (
              <article key={destination.href} className="flex flex-col rounded-2xl border border-[#e6dfd5] bg-white p-8">
                <h3 className="font-serif text-3xl font-semibold">Indian wedding in {destination.name}</h3>
                <p className="mt-4 flex-1 leading-7 text-[#4d403a]">{destination.description}</p>
                <Link href={destination.href} className="mt-7 font-semibold text-[#7a6841] underline underline-offset-4">Plan an Indian destination wedding in {destination.name}</Link>
              </article>
            ))}
                     <article className="flex flex-col rounded-2xl border border-[#e6dfd5] bg-[#f8f5f0] p-8"><h3 className="font-serif text-3xl font-semibold">Explore all destinations</h3><p className="mt-4 flex-1 leading-7 text-[#4d403a]">Compare additional resort hubs across Mexico, the Caribbean, and Costa Rica with room-block, guest-access, and ceremony-venue guidance.</p><Link href="/destinations/" className="mt-7 font-semibold text-[#7a6841] underline underline-offset-4">View All Destinations →</Link></article>
          </div>
          <div className="mt-8 text-center"><Link href="/destinations/" className="inline-flex rounded-full bg-[#7a6841] px-7 py-3.5 text-sm font-semibold text-white">Compare Current Destinations</Link></div>
        </div>
      </section>

      <section className="bg-[#1f1f1f] px-6 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#c5a059]">Free · private · no email gate</p>
            <h2 className="mb-5 font-serif text-4xl font-semibold !text-white sm:text-5xl">Start with the numbers families usually miss</h2>
            <p className="text-lg leading-8 !text-white/75">
              Enter your own quotes and assumptions. CeremonyVerse does not insert a universal package price or require contact information to show the result.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {calculatorTools.map((tool) => (
              <article key={tool.href} className="flex flex-col rounded-2xl border border-white/15 bg-white/5 p-7 sm:p-8">
                <h3 className="font-serif text-2xl font-semibold !text-white">{tool.title}</h3>
                <p className="mt-3 flex-1 leading-7 !text-white/70">{tool.description}</p>
                <Link href={tool.href} className="mt-7 inline-flex self-start rounded-full bg-[#c5a059] px-6 py-3 text-sm font-semibold !text-[#1f1f1f] transition hover:bg-[#d6bb7d]">
                  {tool.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">Destination-wedding planning</p>
            <h2 className="mb-5 font-serif text-4xl font-semibold sm:text-5xl">Choose the planning and family support you need</h2>
            <p className="text-lg leading-8 text-[#4d403a]">
              Package details and starting planning fees are public so you can compare the scope. Your final written
              proposal reflects the destination, dates, events, guest count, staffing, travel, and requested additions.
            </p>
            <p className="mt-5 font-semibold text-[#7a6841]">{mexicoAvailabilityMessage}</p>
          </div>

          <article className="mb-9 rounded-3xl border border-[#7a6841] bg-[#f4eee4] p-7 shadow-sm sm:p-9">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6841]">Your paid starting plan</p>
                <h3 className="mt-3 font-serif text-3xl font-semibold">{destinationFeasibilityPlan.name} — {destinationFeasibilityPlan.priceLabel}</h3>
                <p className="mt-4 leading-7 text-[#4d403a]">
                  After the free consultation, turn your own guest count, event schedule, budget scope, travel obligations,
                  and current written proposals into a practical action brief.
                </p>
                <p className="mt-4 font-semibold leading-7 text-[#7a6841]">
                  Sign an eligible CeremonyVerse destination-planning contract within 30 days after the written plan is delivered,
                  and the full $300 is credited toward your CeremonyVerse planning service fee.
                </p>
                <Link href={destinationFeasibilityPlan.href} className="mt-6 inline-flex justify-center rounded-full bg-[#7a6841] px-7 py-3.5 text-sm font-semibold text-white">
                  See What $300 Includes
                </Link>
              </div>
              <aside className="rounded-2xl border border-[#d9cfbf] bg-white p-6">
                <h4 className="font-serif text-2xl font-semibold">What Happens in Your First 48 Hours</h4>
                <p className="mt-2 text-sm leading-6 text-[#4d403a]">Get started with Mini; session and delivery dates are confirmed in your written scope.</p>
                <ol className="mt-5 space-y-4 text-sm leading-6 text-[#4d403a]">
                  <li><strong className="text-[#7a6841]">1. Confirm your scope.</strong> Review the written scope and payment details with Mini.</li>
                  <li><strong className="text-[#7a6841]">2. Share what you have.</strong> Gather dates, guest count, budget worksheets, and up to two current proposals, if available.</li>
                  <li><strong className="text-[#7a6841]">3. Prepare for your working session.</strong> Arrange your 60-minute session; the written action brief and 20-minute follow-up come next.</li>
                </ol>
              </aside>
            </div>
          </article>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {mexicoPackages.map((tier) => (
              <article key={tier.name} className="flex flex-col rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-8">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">{tier.category}</p>
                <h3 className="cv-package-title">{tier.name}</h3>
                {tier.priceLabel && <p className="mb-3 font-serif text-3xl font-semibold text-[#1f1f1f]">{tier.priceLabel}</p>}
                <p className="mb-4 text-sm font-semibold text-[#7a6841]">{tier.timeline}</p>
                <p className="mb-7 flex-1 leading-7 text-[#4d403a]">{tier.description}</p>
                <Link href={tier.href} className="inline-flex justify-center rounded-full border border-[#7a6841] px-5 py-3 text-center text-sm font-semibold text-[#7a6841]">
                  {tier.cta}
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm leading-6 text-[#5e4a40]">{destinationPackagePricingNote}</p>
        </div>
      </section>

      <section className="bg-[#f4eee4] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">Destination planning first · India sourcing when needed</p>
            <h2 className="mb-5 font-serif text-4xl font-semibold sm:text-5xl">Keep the destination plan central, then add India sourcing only if it helps</h2>
            <p className="text-lg leading-8 text-[#4d403a]">
              Destination planning stands on its own. India sourcing is a separate paid service that can be added only when it is useful and explicitly included in your proposal.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            {servicePillars.map((service) => (
              <article key={service.label} className="flex flex-col rounded-2xl border border-[#d9cfbf] bg-white p-8 sm:p-10">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6841]">{service.label}</p>
                <h3 className="mb-4 font-serif text-3xl font-semibold">{service.title}</h3>
                <p className="mb-6 leading-7 text-[#4d403a]">{service.description}</p>
                <ul className="mb-8 flex-1 space-y-3 text-sm leading-6 text-[#4d403a]">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <span aria-hidden="true" className="text-[#7a6841]">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href={service.href} className="inline-flex items-center justify-center self-start rounded-full border border-[#7a6841] px-6 py-3 text-sm font-semibold text-[#7a6841] transition hover:bg-[#7a6841] hover:text-white">
                  {service.cta}
                </Link>
              </article>
            ))}
          </div>

        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">Honest answers before you commit</p>
            <h2 className="font-serif text-4xl font-semibold sm:text-5xl">Common questions</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {faqs.map((faq) => (
              <article key={faq.question} className="rounded-2xl border border-[#e6dfd5] bg-white p-8">
                <h3 className="mb-4 font-serif text-2xl font-semibold">{faq.question}</h3>
                <p className="leading-7 text-[#4d403a]">{faq.answer}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/faq/" className="font-semibold text-[#7a6841] underline underline-offset-4">Read all frequently asked questions</Link>
          </div>
        </div>
      </section>

      <section className="bg-[#7a6841] px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#f0dfbd]">Start with clarity</p>
          <h2 className="mb-5 font-serif text-4xl font-semibold sm:text-5xl">Tell us where your destination-wedding plan stands</h2>
          <p className="mb-4 text-lg leading-8 text-white/85">
            Your first 30-minute consultation is free. We&apos;ll separate the event budget from rooms and travel,
            identify the right destination-planning scope, and explain any paid next step before you decide.
          </p>
          <div className="mx-auto max-w-2xl rounded-2xl border border-white/15 bg-white/10 p-4 text-left backdrop-blur-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f0dfbd]">What happens after you book</p>
            <ol className="mt-3 space-y-2 text-sm leading-6 text-white/90">
              <li><span className="font-semibold text-white">1. Instant confirmation</span> — Google Calendar sends your invite and video link.</li>
              <li><span className="font-semibold text-white">2. We prepare</span> — we review your destination, dates, guest count, and proposal notes before the call.</li>
              <li><span className="font-semibold text-white">3. 30-minute call</span> — you leave with a clear next step, whether free tools, the $300 written plan, or a planning package.</li>
            </ol>
            <p className="mt-3 text-xs leading-5 text-white/70">Replies within 24 hours · Email bhamini@ceremonyverse.com · WhatsApp / call +1 (215) 341-9990</p>
          </div>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/schedule/?from=homepage-final" className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#1f1f1f]">
              Book your free 30-minute call
            </Link>
            <a href="https://wa.me/12153419990" className="px-5 py-3 text-sm underline">WhatsApp Mini instead — replies within 24 hours</a>
          </div>
        </div>
      </section>
    </main>
  )
}

import Link from "next/link"
import {
  buildBreadcrumb,
  buildFaqSchema,
  buildMetadata,
  buildServiceSchema,
  JsonLd,
} from "@/lib/seo"

const path = "/resorts/hard-rock-cancun-vs-generations-riviera-maya/"
const description =
  "Side-by-side logistics comparison of Hard Rock Hotel Cancún and Generations Riviera Maya for 100–150 guest Gujarati and Hindu weddings: airport transfers, elder mobility, room blocks, vendor/mandap fees, Baraat, Havan permits, rain backups, and Jain/satvik catering."

export const metadata = buildMetadata({
  path,
  title: "Hard Rock Cancún vs. Generations Riviera Maya Wedding",
  description,
  image: "/images/proof/family-destination-baarat.webp",
  keywords: [
    "Hard Rock Hotel Cancun Gujarati wedding",
    "Generations Riviera Maya Indian wedding",
    "Hard Rock Cancun vs Generations Riviera Maya wedding",
    "100 to 150 guest Hindu destination wedding Mexico",
    "Jain satvik wedding catering Cancun Riviera Maya",
  ],
})

type ComparisonRow = {
  factor: string
  hardRock: string
  generations: string
  verifyInWriting: string
}

const comparisonRows: ComparisonRow[] = [
  {
    factor: "Overall 100–150 guest fit",
    hardRock:
      "Lively Hotel Zone energy suited to large Garba, Sangeet, and Baraat crowds who want nightlife and high activity.",
    generations:
      "Calmer, all-suite family setting connected to adults-only El Dorado Royale—strong for multi-generational groups with kids and grandparents.",
    verifyInWriting:
      "Confirm which guest ages, event curfews, and adult-only vs. family zones match your crowd.",
  },
  {
    factor: "Airport transfers (CUN)",
    hardRock:
      "Approximately 20 minutes from Cancún International Airport (CUN), which simplifies staggered US and Canadian arrival waves.",
    generations:
      "Longer Riviera Maya highway transfer south of CUN; staggered flights across multiple arrival days require a shared flight manifest.",
    verifyInWriting:
      "Confirm private transfer provider, manifest cutoff, waiting-time rules, and elder/child-seat accommodations.",
  },
  {
    factor: "Layout & elder mobility",
    hardRock:
      "Vertical tower layout centered on main elevator banks; walking distances can feel compact when guests are assigned near the same bank.",
    generations:
      "Spread across multiple buildings; third-floor units without easy elevator paths or distant buildings can create 10-minute walks for grandparents.",
    verifyInWriting:
      "Lock in building numbers, ground-floor or elevator proximity near ceremony venues, shaded walkways, and cart shuttles in writing.",
  },
  {
    factor: "Room-block terms",
    hardRock:
      "Watch deposit milestones, attrition thresholds, drop dates, and USD vs. CAD guest-portal billing rules.",
    generations:
      "Verify how multi-category blocks work across Generations suites and connected adults-only El Dorado Royale rooms.",
    verifyInWriting:
      "Confirm minimum-fill percentage, penalty-free release deadline, and whether adults-only El Dorado rooms count toward one block.",
  },
  {
    factor: "Outside-vendor & mandap rules",
    hardRock:
      "Outside DJs or decorators can trigger per-vendor fees, mandatory resort mandap-platform staging fees, and specific stage dimension limits.",
    generations:
      "Haldi lawn/garden quotes can carry separate add-on fees for shade structures, wash-up stations, turmeric cleanup, and outside-vendor passes.",
    verifyInWriting:
      "Get itemized outside-vendor fees, day-pass/overnight rules, vendor meal rates, mandap staging sizes, and in-house AV minimums before signing.",
  },
  {
    factor: "Baraat routes",
    hardRock:
      "Verify paved procession distance, sound curfew, and confirm any resort-supplied horse is trained for dhol noise and 100–150 guests.",
    generations:
      "Check walkway width, sand vs. paved footing, horse or golf-cart permissions, and noise rules near neighboring suites.",
    verifyInWriting:
      "Approve the exact route map, vehicle or animal insurance/handler rules, sound limits, and indoor pivot path.",
  },
  {
    factor: "Open-flame Havan policies",
    hardRock:
      "Never assume open flame is approved on a terrace or beach; fire formats are reviewed case by case by resort safety teams.",
    generations:
      "Outdoor wind and resort safety rules determine whether an open-flame kund, enclosed burner, or symbolic option is allowed.",
    verifyInWriting:
      "Obtain written approval for the exact flame/fire-pit format, venue, officiant, safety buffer, permits, weather backup, and any fee.",
  },
  {
    factor: "Indoor rain backups",
    hardRock:
      "Larger indoor ballroom inventory generally provides more straightforward capacity for 100–150 guest Garba, ceremony, and reception pivots.",
    generations:
      "More intimate indoor backup spaces; capacity can tighten quickly once a mandap, stage, dance floor, and buffet stations are drawn.",
    verifyInWriting:
      "Name the exact indoor room for every event, confirm seated capacity with mandap/stage drawn, ceiling height, decision cutoff, and flip fees.",
  },
  {
    factor: "Multi-day Indian catering",
    hardRock:
      "Experienced staff, but \"vegetarian\" is not automatically Jain or satvik—late kitchen requests risk scrambled day-of workarounds.",
    generations:
      "Confirm whether an in-house Indian chef or outside caterer handles multi-day menus and how cross-contact is prevented across kitchens.",
    verifyInWriting:
      "Attach a dish-by-dish addendum: no onion/garlic (satvik), no root veg (Jain), separate cookware/oil, chafing labels, and outside-chef fees.",
  },
]

const keyHighlights = [
  {
    label: "Guest range covered",
    value: "100–150 guests",
    detail: "Benchmarked from Mini's 2019 (~150 guests) and Feb 2023 (~130 guests) family weddings.",
  },
  {
    label: "Airport gateway",
    value: "CUN (~20 min vs. corridor)",
    detail: "Hard Rock Cancún sits in the Hotel Zone; Generations is farther south along Riviera Maya.",
  },
  {
    label: "Primary differentiator",
    value: "Energy vs. all-suite calm",
    detail: "Ballroom scale and nightlife at Hard Rock vs. multi-generational suite flow at Generations.",
  },
  {
    label: "Shared contract rule",
    value: "Nothing verbal counts",
    detail: "Both properties require written room-block, vendor, mandap, Havan, rain, and Jain addenda.",
  },
]

const faqs = [
  {
    question: "Are Hard Rock Hotel Cancún and Generations Riviera Maya client weddings for CeremonyVerse?",
    answer:
      "No. Both celebrations — Hard Rock Hotel Cancún in 2019 (~150 guests) and Generations Riviera Maya in February 2023 (~130 guests) — were Bhamini \"Mini\" Patel's own family destination weddings, not CeremonyVerse client projects or testimonials. CeremonyVerse shares those firsthand operational lessons honestly so families know what to verify in writing before signing.",
  },
  {
    question: "Which resort handles a 100–150 guest rain backup more easily?",
    answer:
      "Hard Rock Hotel Cancún generally offers larger indoor ballroom inventory for 100–150 guest Garba, ceremony, and reception pivots. Generations Riviera Maya has more intimate indoor spaces, so you must confirm exact seated capacity with the mandap, stage, dance floor, and buffet layouts drawn before signing.",
  },
  {
    question: "Can either resort guarantee Jain, satvik, or pure-vegetarian catering?",
    answer:
      "Only when confirmed in writing. Never rely on a general claim that a property hosts Indian weddings. Ask for a dish-by-dish catering addendum specifying no onion or garlic (satvik), no root vegetables (Jain), separate cookware and frying oil, dedicated chafing labels, and whether an in-house Indian chef or outside caterer is leading service.",
  },
  {
    question: "Are open-flame Havans and Baraat horses automatically allowed at both resorts?",
    answer:
      "No. Do not assume an open-flame Havan or trained Baraat horse is included or permitted. Confirm exact flame/fire-pit format, safety rules, permits, Baraat route surface, horse/vehicle noise training, sound curfews, and any added fees in your signed event addendum.",
  },
]

const breadcrumbSchema = buildBreadcrumb([
  { name: "Destinations", url: "/destinations/" },
  { name: "Resort Profiles", url: "/resorts/" },
  { name: "Hard Rock Cancún vs. Generations Riviera Maya", url: path },
])

const serviceSchema = buildServiceSchema({
  name: "Hard Rock Hotel Cancún vs. Generations Riviera Maya Wedding Feasibility Comparison",
  description,
  url: path,
  image: "/images/proof/family-destination-baarat.webp",
  category: "Indian Destination Wedding Planning",
  areaServed: ["Mexico", "United States", "Canada"],
})

const faqSchema = buildFaqSchema(faqs)

export default function HardRockVsGenerationsPage() {
  return (
    <main className="min-h-screen bg-[#faf8f5] text-[#1f1f1f]">
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />
      <JsonLd id="schema-service" data={serviceSchema} />
      <JsonLd id="schema-faq" data={faqSchema} />

      <section className="bg-[#1f1f1f] px-6 py-24 text-white sm:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#c5a059]">
            Resort feasibility comparison · 100–150 guests
          </p>
          <h1 className="font-serif text-4xl font-semibold leading-tight !text-white sm:text-6xl">
            Hard Rock Hotel Cancún vs. Generations Riviera Maya
          </h1>
          <p className="mx-auto mt-7 max-w-4xl text-lg leading-8 !text-white/80">
            An honest logistics comparison for 100–150 guest Gujarati and Hindu destination weddings — drawn directly
            from Mini Patel&apos;s firsthand family destination weddings at Hard Rock Hotel Cancún (2019) and
            Generations Riviera Maya (February 2023), not client projects or testimonials.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/schedule/?from=hard-rock-vs-generations-hero"
              className="rounded-full bg-[#c5a059] px-7 py-4 text-sm font-semibold !text-[#1f1f1f]"
            >
              Book Free 30-Minute Consultation
            </Link>
            <Link
              href="/pricing/?from=hard-rock-vs-generations-hero"
              className="rounded-full border border-white/55 px-7 py-4 text-sm font-semibold !text-white"
            >
              See $300 Feasibility &amp; Action Plan
            </Link>
          </div>
          <p className="mt-6 text-sm leading-6 !text-white/60">
            Serving U.S. &amp; Canadian NRI families · Independent evaluation — not resort endorsements or affiliations
          </p>
        </div>
      </section>

      <section className="border-b border-[#e6dfd5] bg-white px-6 py-10">
        <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {keyHighlights.map((item) => (
            <article key={item.label} className="rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">{item.label}</p>
              <h2 className="mt-3 font-serif text-2xl font-semibold sm:text-3xl">{item.value}</h2>
              <p className="mt-3 text-sm leading-6 text-[#4d403a]">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6841]">
              Honest summary from real family weddings
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
              How both properties perform once 100–150 guests arrive
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#4d403a]">
              Both resorts host South Asian celebrations, yet the operational friction points are very different once
              flights, grandparents, mandap decorators, and multi-day kitchens are on the clock.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <article className="rounded-2xl border border-[#d9cfbf] bg-white p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6841]">
                Family wedding 01 · 2019 (~150 guests)
              </p>
              <h3 className="mt-3 font-serif text-3xl font-semibold">Hard Rock Hotel Cancún</h3>
              <ul className="mt-6 space-y-4 leading-7 text-[#4d403a]">
                <li className="flex gap-3">
                  <span aria-hidden="true" className="text-[#7a6841]">✓</span>
                  <span>
                    <strong>Transfers &amp; indoor scale:</strong> Roughly 20 minutes from Cancún International Airport
                    (CUN) with larger indoor ballroom options that give 100–150 guest rain backups more breathing room.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true" className="text-[#7a6841]">→</span>
                  <span>
                    <strong>Mandap staging &amp; vendor fees:</strong> Outside DJs and decorators can carry extra
                    vendor fees, and the resort required its own mandap platform staging with fixed dimensions — catch
                    those specs in writing before workshop fabrication begins.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true" className="text-[#7a6841]">→</span>
                  <span>
                    <strong>Baraat horse &amp; Jain meals:</strong> Confirm in writing whether a resort horse is trained
                    for 150-guest dhol noise, and never wait until wedding week to clarify Jain vs. general vegetarian
                    prep rules.
                  </span>
                </li>
              </ul>
            </article>

            <article className="rounded-2xl border border-[#d9cfbf] bg-[#f4eee4] p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6841]">
                Family wedding 02 · February 2023 (~130 guests)
              </p>
              <h3 className="mt-3 font-serif text-3xl font-semibold">Generations Riviera Maya</h3>
              <ul className="mt-6 space-y-4 leading-7 text-[#4d403a]">
                <li className="flex gap-3">
                  <span aria-hidden="true" className="text-[#7a6841]">✓</span>
                  <span>
                    <strong>All-suite family pace:</strong> A calmer multi-generational resort connected to adults-only
                    El Dorado Royale, with scenic beach and pool-deck settings for Sangeet nights.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true" className="text-[#7a6841]">→</span>
                  <span>
                    <strong>Building assignments &amp; airport manifests:</strong> Room blocks split across buildings
                    can leave elders with 10-minute walks or third-floor stairs, and staggered flight manifests must go
                    to every transfer provider and the resort manager in one shared schedule.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true" className="text-[#7a6841]">→</span>
                  <span>
                    <strong>Haldi add-ons &amp; rain capacity:</strong> Quote shade structures, wash-up stations, and
                    turmeric cleanup up front, and verify exact seated indoor backup capacity with the mandap drawn.
                  </span>
                </li>
              </ul>
            </article>
          </div>

          <div className="mt-8 rounded-2xl border border-[#e6dfd5] bg-white p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">
              Origin-story disclosure
            </p>
            <p className="mt-2 text-sm leading-6 text-[#4d403a]">
              The observations above come from Mini Patel&apos;s own family celebrations — Hard Rock Hotel Cancún
              (2019) and Generations Riviera Maya (February 2023), alongside a 2024 family wedding at Royalton —
              documented on our{" "}
              <Link href="/real-weddings/" className="font-semibold text-[#7a6841] underline underline-offset-4">
                family wedding experience page
              </Link>
              . They are founder family weddings, <strong>not client weddings or testimonials</strong>. Resort rules,
              minimums, and kitchen teams change over time; verify every item in your current written proposal.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6841]">
              Side-by-side operational matrix
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
              9 factors to compare before signing a room block
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#4d403a]">
              Compare transfers, elder mobility, room-block attrition, vendor and mandap fees, Baraat routes, open-flame
              Havan approvals, rain backups, and Indian catering side by side.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-[#e6dfd5]">
            <table className="min-w-[880px] w-full border-collapse text-left text-sm leading-6">
              <caption className="sr-only">
                Hard Rock Hotel Cancún vs. Generations Riviera Maya comparison for 100–150 guest Gujarati and Hindu
                destination weddings
              </caption>
              <thead className="bg-[#1f1f1f] text-white">
                <tr>
                  <th className="p-5 font-semibold">Planning factor</th>
                  <th className="p-5 font-semibold">Hard Rock Hotel Cancún (2019 · ~150 guests)</th>
                  <th className="p-5 font-semibold">Generations Riviera Maya (Feb 2023 · ~130 guests)</th>
                  <th className="p-5 font-semibold">Confirm in writing</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, index) => (
                  <tr
                    key={row.factor}
                    className={`border-t border-[#e6dfd5] align-top ${
                      index % 2 === 0 ? "bg-[#faf8f5]" : "bg-white"
                    }`}
                  >
                    <th scope="row" className="p-5 font-semibold text-[#1f1f1f]">
                      {row.factor}
                    </th>
                    <td className="p-5 text-[#4d403a]">{row.hardRock}</td>
                    <td className="p-5 text-[#4d403a]">{row.generations}</td>
                    <td className="p-5 text-[#4d403a]">{row.verifyInWriting}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-[#f4eee4] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6841]">
              Free tools &amp; written proposal review
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
              Pressure-test your shortlist before paying a deposit
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#4d403a]">
              Start free with zero email gates, or bring up to two resort proposals to Mini for a written review.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <article className="flex flex-col rounded-2xl border border-[#d9cfbf] bg-white p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">Free · no email wall</p>
              <h3 className="mt-3 font-serif text-2xl font-semibold">Budget Calculator</h3>
              <p className="mt-4 flex-1 text-sm leading-6 text-[#4d403a]">
                Model your guest count, mandap staging, vendor passes, AV minimums, and event estimates in your browser
                and see instant contract warnings for 100+ guests.
              </p>
              <Link
                href="/planning-tools/budget-tracker/"
                className="mt-6 inline-flex justify-center rounded-full bg-[#7a6841] px-6 py-3 text-center text-sm font-semibold text-white"
              >
                Open Budget Calculator
              </Link>
            </article>

            <article className="flex flex-col rounded-2xl border border-[#d9cfbf] bg-white p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">Free · 5 questions</p>
              <h3 className="mt-3 font-serif text-2xl font-semibold">Resort Strategy Matcher</h3>
              <p className="mt-4 flex-1 text-sm leading-6 text-[#4d403a]">
                Select your guest count, elder-mobility needs, open-flame Havan, Baraat, and Jain or satvik kitchen
                requirements for an instant ungated checklist.
              </p>
              <Link
                href="/planning-tools/strategy-matcher/"
                className="mt-6 inline-flex justify-center rounded-full bg-[#7a6841] px-6 py-3 text-center text-sm font-semibold text-white"
              >
                Open Resort Strategy Matcher
              </Link>
            </article>

            <article className="flex flex-col rounded-2xl border border-[#7a6841] bg-white p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">
                Written audit · 100% credited in 30 days
              </p>
              <h3 className="mt-3 font-serif text-2xl font-semibold">$300 Feasibility &amp; Action Plan</h3>
              <p className="mt-4 flex-1 text-sm leading-6 text-[#4d403a]">
                Review up to two resort proposals, room-block attrition terms, vendor fees, and missing line items in
                writing. Signing an eligible planning contract within 30 days credits the full $300 toward the fee.
              </p>
              <Link
                href="/pricing/"
                className="mt-6 inline-flex justify-center rounded-full border border-[#7a6841] px-6 py-3 text-center text-sm font-semibold text-[#7a6841] transition hover:bg-[#7a6841] hover:text-white"
              >
                See $300 Feasibility Plan &amp; Pricing
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6841]">Frequently asked</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
              Hard Rock Cancún vs. Generations Riviera Maya FAQs
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {faqs.map((faq) => (
              <article key={faq.question} className="rounded-2xl border border-[#e6dfd5] bg-white p-8">
                <h3 className="font-serif text-2xl font-semibold">{faq.question}</h3>
                <p className="mt-4 leading-7 text-[#4d403a]">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#e6dfd5] bg-white px-6 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-semibold">Related guides &amp; official sources</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <a
              href="https://mexicancaribbean.travel/destination/cancun/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#e6dfd5] p-5 text-[#4d403a] transition hover:border-[#7a6841]"
            >
              <span className="font-semibold text-[#7a6841] underline">Mexican Caribbean — Cancún</span>
              <span className="mt-2 block text-sm leading-6">Official destination and airport gateway reference</span>
            </a>
            <a
              href="https://www.nhc.noaa.gov/climo/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#e6dfd5] p-5 text-[#4d403a] transition hover:border-[#7a6841]"
            >
              <span className="font-semibold text-[#7a6841] underline">National Hurricane Center climatology</span>
              <span className="mt-2 block text-sm leading-6">
                Official Atlantic basin storm season reference (June 1 – November 30)
              </span>
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm font-semibold text-[#7a6841]">
            <Link href="/destinations/cancun-indian-wedding/" className="underline underline-offset-4">
              Cancún Indian wedding guide
            </Link>
            <Link href="/destinations/riviera-maya-indian-wedding/" className="underline underline-offset-4">
              Riviera Maya Indian wedding guide
            </Link>
            <Link href="/resorts/" className="underline underline-offset-4">
              Browse all resort profiles
            </Link>
            <Link
              href="/blog/hard-rock-cancun-vs-generations-riviera-maya-gujarati-wedding/"
              className="underline underline-offset-4"
            >
              Read Mini&apos;s deep-dive comparison article
            </Link>
          </div>
          <p className="mt-6 text-xs leading-5 text-[#5e4a40]">
            CeremonyVerse Travel is an independent affiliate of A.S.A.P. Cruises Inc. / OutsideAgents.com (Florida
            Seller of Travel No. FST ST15578 · California Seller of Travel No. 2090937-50 · Washington UBID No.
            603189022). Resort, venue, vendor, package, tax, service-charge, and policy terms can change; verify all
            material details in your current signed contract.
          </p>
        </div>
      </section>
    </main>
  )
}

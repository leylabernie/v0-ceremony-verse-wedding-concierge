import Link from "next/link";
import { PlanningPackageSummary } from "@/components/planning-package-summary";
import { PlanningNextStep } from "@/components/planning-next-step";
import { mexicoPackages } from "@/lib/mexico-packages";
import { SeoNav } from "@/components/seo-nav";
import {
  JsonLd,
  buildBreadcrumb,
  buildFaqSchema,
  buildHowToSchema,
  buildMetadata,
  buildServiceSchema,
} from "@/lib/seo";

export const metadata = buildMetadata({
  path: "/indian-destination-wedding-planner-mexico/",
  title: "Indian Destination Wedding Planner in Mexico | Gujarati & Hindu Weddings (2026)",
  description:
    "Flat-fee Gujarati & Hindu wedding planning in Cancún & Riviera Maya from $4,000. Resort audits, Jain catering & outfit sourcing. Free 30-min call.",
  keywords:
    "Indian destination wedding Mexico, Indian wedding Cancun, Indian wedding Riviera Maya, South Asian wedding resort Mexico, Indian wedding Mexico cost, Cancun wedding planning guide",
});

const breadcrumbSchema = buildBreadcrumb([
  { name: "Mexico Destination Wedding Guide", url: "/indian-destination-wedding-planner-mexico/" },
]);

const serviceSchema = buildServiceSchema({
  name: "Indian Destination Wedding Planning Support in Mexico",
  description:
    "Family-facing destination-wedding planning support for Gujarati and Hindu weddings across Mexico, with a written division of responsibilities among CeremonyVerse, the local planning partner, authorized travel providers, resorts, vendors, and the family.",
  url: "/indian-destination-wedding-planner-mexico/",
  category: "Indian Destination Wedding Planning",
  areaServed: ["Mexico", "United States", "Canada"],
  offers: mexicoPackages.map(p => ({name:p.name, price:p.numericPrice!, description:`${p.priceLabel}. ${p.description}`})),
});

const faqItems = [
  { question: "Which Mexico resorts offer free guest lodging logistics for South Asian weddings?", answer: "Do not assume any resort provides this free. Guest booking support, room-block management, transfers and earned complimentary rooms are different services and benefits. Ask each supplier to confirm the current inclusions, qualifying room nights, fees and exclusions in writing. CeremonyVerse can help compare the proposals; supplier contracts and availability control the final terms." },
  { question: "What does an Indian destination wedding planner in Mexico cost?", answer: "CeremonyVerse planning services start at $4,000 for Event Coordination & Management, $5,500 for Partial Planning & Coordination, and $8,000 for Full Planning & Design. The optional $300 Feasibility Plan is a separate written decision service. Resort, catering, décor, vendor and travel costs are additional. Your first 30-minute consultation is free." },
  { question: "What is included in Indian destination wedding packages for Mexico?", answer: "A resort package and a planning package cover different work. A resort package may include named venues, event hours, setup, menus and a guest allowance. CeremonyVerse planning packages cover the coordination, decisions, timelines and on-site services listed for the selected tier. Compare both written scopes, including exclusions, before adding their costs." },
  {
    question: "How much does an Indian destination wedding in Mexico cost?",
    answer:
      "There is no responsible universal total. A published resort package is only one part of the budget. Guest count, room-block terms, number and length of events, venue fees, food and beverage, production, decor, entertainment, photography, beauty, transport, travel, taxes, service charges, and planning fees all affect the final amount. Compare complete written proposals using the same assumptions.",
  },
  {
    question: "Is Cancun or Riviera Maya better for an Indian wedding?",
    answer:
      "Neither is automatically better. Cancun may reduce transfer time and simplify access for some guest groups. Riviera Maya may offer a setting or property that better matches the event plan. Compare the exact resort, spaces, room-block proposal, vendor policies, weather backup, and guest experience.",
  },
  {
    question: "How early should we plan a Mexico destination wedding?",
    answer:
      "Starting 12 months or more before the preferred dates usually gives more flexibility for resort proposals, room blocks, key vendors, guest travel, and custom outfits. High-demand dates or complex multi-day events may require more time. Availability must be confirmed for your actual dates.",
  },
  {
    question: "Is a South Asian resort package the total wedding price?",
    answer:
      "Usually not. Packages may cover a defined guest count, specific event hours, food and beverage, basic decor, or selected services. Additional guests, extra hours, private spaces, outside vendors, upgraded menus, production, taxes, service charges, travel, and other items may be separate. Read the current proposal and contract rather than relying on a headline price.",
  },
  {
    question: "Are the published planning fees the complete wedding cost?",
    answer:
      "No. CeremonyVerse publishes starting planning fees, but the complete wedding cost also depends on the resort, rooms, venues, events, food and beverage, vendors, production, travel, taxes, service charges, and other third-party costs. The wedding-specific written proposal and current provider documents define the final scope and amounts.",
  },
  {
    question: "What should we ask about Indian catering?",
    answer:
      "Ask who prepares the food, whether outside catering is permitted, how dietary and allergy requirements are handled, whether separate preparation is available, what tasting process applies, and which fees, minimums, service charges, and taxes are additional. Put the agreed menu and operating conditions in writing.",
  },
  {
    question: "Where in Mexico does CeremonyVerse provide destination-wedding support?",
    answer:
      "CeremonyVerse provides destination-wedding planning and support across Mexico. Cancun and Riviera Maya appear often because they are part of the firsthand family experience, but they are not the service limits. Jamaica and Punta Cana are also included in current service coverage.",
  },
];

const protectsFaqItems = [
  {
    question: "Can I read your full contract and scope before paying a deposit?",
    answer:
      "Yes—always. We never ask for a blind deposit before you see our agreement. You receive our full scope of work, fee structure, and refund/credit terms in writing before you pay a dollar.",
  },
  {
    question: "Why do you charge a flat planning fee instead of being \"free\"?",
    answer:
      "\"Free\" destination-wedding travel agencies aren&apos;t actually free—they&apos;re compensated solely through resort room-block commissions and preferred-vendor incentives, and most stop at hotel rooms and airport transfers. Charging a transparent flat fee (starting with our $300 Feasibility & Action Plan, 100% credited within 30 days) ensures we work for you, not the resort&apos;s highest commission tier, and covers the real cultural and ceremony planning big travel agencies don&apos;t handle.",
  },
  {
    question: "Will my guests pay more for rooms in our block than if they booked online?",
    answer:
      "No. We review group-block rates against public resort pricing and negotiate price-matching and attrition protections into your resort contract before you sign, so your guests aren&apos;t penalized or overcharged to subsidize your wedding.",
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
      "We maintain a 24-hour reply guarantee—you communicate directly with Mini and our dedicated planning team, never a multi-day corporate ticket queue. For guest travel, we track flight manifests and arrival windows directly so guests aren&apos;t left stranded at the airport.",
  },
  {
    question: "What if we&apos;re just starting out and aren&apos;t ready for full planning?",
    answer:
      "Start with our $300 Feasibility & Action Plan (100% credited toward full planning within 30 days) or schedule a free intro call. You&apos;ll get an honest, zero-pressure breakdown of whether Cancún/Riviera Maya fits your guest count and budget—with zero budget-shaming and zero obligation to book more.",
  },
]

const faqSchema = buildFaqSchema([...faqItems, ...protectsFaqItems])


const howToSchema = buildHowToSchema({
  name: "How to Compare Indian Destination Wedding Options in Mexico",
  description:
    "A decision framework for comparing Cancun and Riviera Maya resorts for a South Asian wedding.",
  url: "/indian-destination-wedding-planner-mexico/",
  totalTime: "PT45M",
  steps: [
    {
      name: "Normalize the guest and event assumptions",
      text: "Use the same guest count, room nights, event list, event hours, meal plan, ceremony requirements, and budget categories for every proposal.",
    },
    {
      name: "Compare the room-block contract",
      text: "Review rates, minimum stays, deposits, attrition, complimentary rooms, upgrades, cut-off dates, cancellation terms, and guest booking support.",
    },
    {
      name: "Compare event-space and vendor policies",
      text: "Confirm guaranteed spaces, capacity, weather backups, curfews, production rules, outside-vendor fees, catering conditions, and ceremony-specific permissions.",
    },
    {
      name: "Build the complete budget",
      text: "Add package costs, additional guests and hours, taxes, service charges, decor, production, specialists, guest logistics, planning, travel, and contingency.",
    },
    {
      name: "Choose only after written confirmation",
      text: "Use the complete written proposal and contract—not a brochure, social post, or headline package price—to make the final decision.",
    },
  ],
});

const budgetRows = [
  ["Resort and room block", "Guest room rates, minimum stays, deposits, attrition, concessions, upgrades, and cancellation terms"],
  ["Private events and catering", "Spaces, event hours, menus, open bars, minimums, additional guests, overtime, taxes, and service charges"],
  ["Decor and production", "Mandap or ceremony structure, stage, florals, furniture, dance floor, lighting, audio, rigging, power, and load-in"],
  ["Wedding specialists", "Planning, photography, cinema, DJ or entertainment, beauty, mehndi, officiants, transport, stationery, and content creation"],
  ["Guest experience", "Airport transfers, welcome events, bags, excursions, accessibility support, child care, hospitality desk, and emergency plans"],
  ["India shopping", "Outfits, tailoring, accessories, gifts, shipping, duty, contingency time, and any Mexico delivery arrangements"],
];

const timeline = [
  {
    when: "12+ months before",
    title: "Set the decision framework",
    text: "Define the date range, guest origins, estimated guest count, ceremony needs, event list, room expectations, accessibility needs, and working budget. Request comparable resort proposals.",
  },
  {
    when: "9–12 months before",
    title: "Contract the foundation",
    text: "Select the property after legal and financial review, then confirm the planner and the most date-sensitive specialists. Launch guest communication only after the room-block process is clear.",
  },
  {
    when: "6–9 months before",
    title: "Design the operating plan",
    text: "Develop each event, confirm catering and production feasibility, begin custom shopping, and create a guest information structure for travel, rooms, attire, and schedules.",
  },
  {
    when: "3–6 months before",
    title: "Move from ideas to approvals",
    text: "Approve menus, layouts, decor direction, entertainment, ceremony logistics, vendor access, transport, beauty schedules, and outfit milestones. Track every open item with an owner and due date.",
  },
  {
    when: "Final 90 days",
    title: "Finalize counts and contingencies",
    text: "Reconcile guest data, rooming lists, dietary needs, payments, insurance, travel, shipping, vendor paperwork, weather plans, medical contacts, and the master event timeline.",
  },
];

export default function MexicoDestinationGuidePage() {
  return (
    <main className="min-h-screen bg-[#faf8f5]">
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />
      <JsonLd id="schema-faq" data={faqSchema} />
      <JsonLd id="schema-howto" data={howToSchema} />
      <JsonLd id="schema-service" data={serviceSchema} />

      <SeoNav />

      <section className="bg-[#1f1f1f] px-6 py-24 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-[#c5a059]">
            Gujarati & Hindu weddings · 2026/2027 planning
          </p>
          <h1
            className="text-4xl font-semibold leading-tight md:text-6xl"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Your Indian destination wedding planner in Mexico
          </h1>
          <p className="mt-4 text-sm font-medium text-[#c5a059]">Updated December 2026</p>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[#e8dfd2]">CeremonyVerse provides transparent flat-fee planning for multi-day Indian and South Asian destination weddings across Mexico and the Caribbean. Start with a $300 Feasibility Plan—credited in full toward your planning fee within 30 days—to get a resort contract and attrition audit before you sign. We also protect vegetarian, Jain, and satvik catering requirements in writing with your resort or approved outside caterer.</p>
          <p className="mx-auto mt-3 max-w-3xl text-sm font-medium text-[#e8dfd2]/90"><strong>Who this is for:</strong> US and Canadian couples and parents planning Indian or South Asian destination weddings in Mexico and the Caribbean.</p>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-[#e8dfd2] md:text-xl">
            Plan your Cancun or Riviera Maya wedding with one central contact for your family. CeremonyVerse helps U.S. and Canadian Gujarati and Hindu families coordinate resort comparisons, guest information and celebrations—from Mehndi and Haldi to Sangeet, Baraat, Pheras and reception. Planning services start at $4,000.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/schedule/"
              className="rounded-lg bg-[#7a6841] px-8 py-4 text-lg font-bold text-white"
            >
              Request a Free 30-Minute Consultation
            </Link>
            <a
              href="https://wa.me/12153419990?text=Hi%20Mini%2C%20I%20am%20planning%20an%20Indian%20wedding%20in%20Mexico%20and%20would%20like%20a%20free%2030-minute%20consultation.%20Dates%3A%20__.%20Guests%3A%20__.%20Resorts%20considered%3A%20__."
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border-2 border-[#c5a059] px-8 py-4 text-lg font-bold text-white"
            >
              WhatsApp Mini Directly
            </a>
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#e8dfd2]">
            Your first 30-minute call is free. Bring your preferred dates, estimated guest count
            and any resort proposal. We will discuss your celebrations, planning priorities
            and the next step that fits your family. You can contact Mini on WhatsApp without registering.
          </p>
        </div>
      </section>

      <PlanningPackageSummary />

      <section aria-label="Why Couples Switch to CeremonyVerse" className="bg-[#faf8f5] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">Why couples switch</p>
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>Why Couples Switch to CeremonyVerse</h2>
            <p className="mt-4 text-sm leading-6 text-[#4d403a]">Four boundaries families ask for before they sign a resort contract or book outfit sourcing.</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-[#e6dfd5] bg-white p-6">
              <h3 className="font-semibold text-[#1f1f1f]">Contract before payment</h3>
              <p className="mt-2 text-sm leading-6 text-[#4d403a]">Written scope, fees, milestones, and exclusions are shared before checkout. No payment window opens until you approve.</p>
            </article>
            <article className="rounded-2xl border border-[#e6dfd5] bg-white p-6">
              <h3 className="font-semibold text-[#1f1f1f]">Zero hidden room-block markups</h3>
              <p className="mt-2 text-sm leading-6 text-[#4d403a]">$150, $200, $799, and $2,499 are flat service fees. Resort, travel, and vendor costs are itemized outside — no hidden commission.</p>
            </article>
            <article className="rounded-2xl border border-[#e6dfd5] bg-white p-6">
              <h3 className="font-semibold text-[#1f1f1f]">Line-item resort audits first</h3>
              <p className="mt-2 text-sm leading-6 text-[#4d403a]">The optional $300 Feasibility &amp; Action Plan audits up to two proposals line by line. The full $300 is credited within 30 days toward an eligible planning contract.</p>
            </article>
            <article className="rounded-2xl border border-[#e6dfd5] bg-white p-6">
              <h3 className="font-semibold text-[#1f1f1f]">24-hour reply guarantee</h3>
              <p className="mt-2 text-sm leading-6 text-[#4d403a]">Every paid plan includes replies within 24 hours, and your first 30-minute consultation is free.</p>
            </article>
          </div>
          <p className="mt-8 text-center text-sm leading-6 text-[#4d403a]">See the 5 written checks that catch $60k–$80k proposal gaps: <Link href="/blog/indian-destination-wedding-resort-proposal-traps/" className="font-semibold text-[#7a6841] underline underline-offset-4">5 Hidden Traps in Resort Proposals</Link>.</p>
        </div>
      </section>


      <section aria-label="What&apos;s Actually Included: Travel-Only Agency vs. CeremonyVerse" className="bg-white px-6 py-16 sm:py-20">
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
                    <td className="p-4 text-center font-medium text-[#1f1f1f] bg-[#f4eee4]">Included via $150, $200, $799, or $2,499 — Groom Outfit, Bridal Lehenga, Guided, or Full Bridal Concierge</td>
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

      <section className="bg-white px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 rounded-3xl border border-[#d9cfbf] bg-[#faf8f5] p-8 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#7a6841]">Gujarati family planning in Mexico</p>
            <h2
              className="mt-3 text-3xl font-semibold text-[#1f1f1f] md:text-4xl"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Start with the celebrations your family wants to protect.
            </h2>
            <p className="mt-5 max-w-3xl leading-relaxed text-[#4d403a]">
              If your family is planning Vidhi, Garba/Sangeet with Mehendi, Baraat, Pheras with Vidai, and a final reception, use the Gujarati planning guide to organize family approvals, resort questions, guest realities, and clear provider handoffs before a larger commitment.
            </p>
          </div>
          <div className="flex lg:justify-end">
            <Link href="/gujarati-destination-wedding-mexico/" className="inline-flex rounded-full bg-[#7a6841] px-7 py-3.5 text-sm font-semibold text-white">
              Open the Gujarati Wedding in Mexico Guide
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-12"><div className="mx-auto max-w-5xl"><h2 className="font-serif text-3xl font-semibold">Plan every celebration as part of one wedding</h2><div className="mt-6 grid gap-5 md:grid-cols-2">{[["Mehndi and Haldi", "Reserve shade, washable surfaces, artist seating, guest lunch, outfit changes, and a comfortable place for elders. Confirm whether Haldi stains or cleanup carry an extra charge."],["Sangeet and Garba", "Agree on performance order, floor space, sound checks, microphones, a Garba playlist, stage access, dinner timing, and the music cutoff. The production layout determines usable capacity."],["Baraat and Hindu ceremony", "Confirm the procession route, groom arrival, priest timing, approved ceremony fire, mandap safety, seating, drinking water, and family roles. Put the rain location on the same event schedule."],["Reception", "Coordinate the couple entrance, speeches, plated or buffet service, dance floor, bar hours, dietary labels, and pack-down. Include a private cost decision for any overtime."]].map(([title,text])=><article key={title} className="rounded-xl border border-[#d9cfbf] p-6"><h3 className="font-serif text-2xl font-semibold">{title}</h3><p className="mt-3 leading-7 text-[#4d403a]">{text}</p></article>)}</div><p className="mt-6 leading-7">For a four-day schedule, detailed food questions, and a complete cost worksheet, read the <Link href="/blog/indian-destination-wedding-mexico-complete-guide/" className="font-semibold text-[#7a6841] underline">complete Indian wedding in Mexico guide</Link>.</p></div></section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#7a6841]">
              The first decision
            </p>
            <h2
              className="text-3xl font-semibold text-[#1f1f1f] md:text-4xl"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Cancun versus Riviera Maya
            </h2>
            <p className="mt-5 leading-relaxed text-[#4d403a]">
              Destination names are useful search filters, not final answers. The property and contract determine
              whether the wedding actually works.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-[#e6dfd5] bg-white p-8">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#7a6841]">Cancun</p>
              <h3 className="mt-3 text-2xl font-semibold text-[#1f1f1f]">Often useful when access leads.</h3>
              <ul className="mt-6 space-y-3 leading-relaxed text-[#4d403a]">
                <li>• Compare transfer time from Cancun International Airport for the actual property.</li>
                <li>• Check whether the resort can keep multiple events private and operationally distinct.</li>
                <li>• Verify event-space capacity using your layouts, stage, dance floor, and production—not a cocktail maximum.</li>
                <li>• Review urban noise, property density, guest movement, and weather backups.</li>
              </ul>
              <Link href="/destinations/cancun-indian-wedding/" className="mt-6 inline-flex font-semibold text-[#7a6841] underline underline-offset-4">Open the complete Cancún Indian wedding guide</Link>
            </article>
            <article className="rounded-2xl border border-[#e6dfd5] bg-white p-8">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#7a6841]">Riviera Maya</p>
              <h3 className="mt-3 text-2xl font-semibold text-[#1f1f1f]">Often useful when setting leads.</h3>
              <ul className="mt-6 space-y-3 leading-relaxed text-[#4d403a]">
                <li>• Compare airport transfer time and the plan for late arrivals or split travel days.</li>
                <li>• Evaluate privacy, walking distances, golf-cart or shuttle needs, and accessibility.</li>
                <li>• Check rain, wind, heat, insects, beach access, sound limits, and indoor backups.</li>
                <li>• Confirm whether the chosen property—not just its brand—supports the full event plan.</li>
              </ul>
              <Link href="/destinations/riviera-maya-indian-wedding/" className="mt-6 inline-flex font-semibold text-[#7a6841] underline underline-offset-4">Open the complete Riviera Maya Indian wedding guide</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#7a6841]">
                The number that matters
              </p>
              <h2
                className="text-3xl font-semibold text-[#1f1f1f] md:text-4xl"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Build a complete wedding budget.
              </h2>
              <p className="mt-5 leading-relaxed text-[#4d403a]">
                Published South Asian packages can be useful starting data. They are not automatically comparable,
                and they rarely represent the entire wedding spend. Normalize every proposal with the same guest
                count, room nights, event hours, inclusions, taxes, and service charges.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Link href="/planning-tools/budget-tracker/" className="inline-flex justify-center rounded-full bg-[#7a6841] px-6 py-3 text-sm font-semibold text-white">Open the Budget Tracker</Link>
                <Link href="/indian-destination-wedding-cost/" className="inline-flex justify-center rounded-full border border-[#7a6841] px-6 py-3 text-sm font-semibold text-[#7a6841]">Read the Complete-Cost Guide</Link>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#e6dfd5]">
              {budgetRows.map(([category, detail], index) => (
                <div
                  key={category}
                  className={`grid gap-2 p-5 md:grid-cols-[0.35fr_0.65fr] ${index % 2 === 0 ? "bg-[#faf8f5]" : "bg-white"}`}
                >
                  <h3 className="font-semibold text-[#1f1f1f]">{category}</h3>
                  <p className="leading-relaxed text-[#4d403a]">{detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8 rounded-xl border border-[#d8c8a2] bg-[#fbf6ea] p-6 text-sm leading-relaxed text-[#5f5132]">
            <strong>Pricing caution:</strong> Resort packages and policies change. Verify every amount and inclusion
            directly with the resort or authorized provider before relying on it. CeremonyVerse does not guarantee
            third-party pricing, availability, package terms, or currency conversions.
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#7a6841]">
              A practical sequence
            </p>
            <h2
              className="text-3xl font-semibold text-[#1f1f1f] md:text-4xl"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Indian wedding Mexico planning timeline
            </h2>
          </div>
          <div className="mt-12 space-y-5">
            {timeline.map((item, index) => (
              <article key={item.when} className="grid gap-5 rounded-2xl border border-[#e6dfd5] bg-white p-7 md:grid-cols-[0.22fr_0.78fr]">
                <div>
                  <span className="text-sm font-semibold text-[#7a6841]">{String(index + 1).padStart(2, "0")}</span>
                  <p className="mt-2 font-semibold text-[#1f1f1f]">{item.when}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#1f1f1f]">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-[#4d403a]">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-center text-sm leading-relaxed text-[#655a54]">
            This is a planning framework, not an availability promise. Your sequence changes with the resort,
            dates, contract deadlines, ceremony requirements, and vendor team.
          </p>
        </div>
      </section>

      <section className="bg-[#1f1f1f] px-6 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#c5a059]">
              Contract questions
            </p>
            <h2
              className="text-3xl font-semibold md:text-4xl"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Do not book until these answers are clear.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              ["Room block", "What happens if guests book outside the block, stay fewer nights, cancel, or miss the cut-off date?"],
              ["Event spaces", "Which spaces are guaranteed, when are they assigned, and what comparable indoor backup is included?"],
              ["Outside vendors", "Who is allowed, what insurance or paperwork is required, and which access or buyout fees apply?"],
              ["Food and beverage", "What menus, dietary controls, service hours, minimums, tastings, taxes, and service charges apply?"],
              ["Production", "What rules govern mandaps, baraats, sound, rigging, power, flames, fireworks, animals, load-in, and curfews?"],
              ["Exit terms", "What deposits are refundable, what happens after a force-majeure event, and how are date changes handled?"],
            ].map(([title, text]) => (
              <article key={title} className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <h3 className="text-xl font-semibold text-[#f8f6f2]">{title}</h3>
                <p className="mt-3 leading-relaxed text-[#d9d0c5]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#7a6841]">
              Clear planning responsibilities
            </p>
            <h2
              className="text-3xl font-semibold text-[#1f1f1f] md:text-4xl"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Know who owns each decision
            </h2>
          </div>
          <div className="mt-10 overflow-hidden rounded-2xl border border-[#e6dfd5]">
            {[
              ["CeremonyVerse", "Family-facing brief, cultural and sourcing requirements, proposal comparison, approvals, guest-information organization, communication oversight, and one central family contact within the written scope."],
              ["Mexico-based planning partner", "Local venue and vendor planning, negotiations, production coordination, operational timelines, and on-site execution as assigned in the signed wedding-specific scope."],
              ["Authorized travel provider or resort", "Room blocks, reservations, guest payments, travel documents, transfers, travel changes, and any travel-related commissions or regulated services."],
              ["Resort and contracted vendors", "Their stated spaces, products, staffing, food and beverage, production, delivery, pricing, policies, safety, and contract performance."],
              ["Couple and family", "Final decisions, accurate guest and ceremony information, approvals, payments, travel documents, insurance choices, and compliance with contract deadlines."],
            ].map(([owner, responsibility], index) => (
              <div key={owner} className={`grid gap-2 p-6 md:grid-cols-[0.28fr_0.72fr] ${index % 2 === 0 ? "bg-[#faf8f5]" : "bg-white"}`}>
                <h3 className="font-semibold text-[#1f1f1f]">{owner}</h3>
                <p className="leading-relaxed text-[#4d403a]">{responsibility}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-[#655a54]">
            CeremonyVerse does not independently sell travel. Travel services must be handled by a properly authorized
            provider, directly by the resort, or through another legally appropriate arrangement. The private proposal
            identifies the selected scope, fees, payment terms, exclusions, and third-party costs before paid work begins.
          </p>
        </div>
      </section>

      <section aria-label="Frequently Asked Questions: How CeremonyVerse Protects You" className="bg-[#faf8f5] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">How we protect you</p>
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">Frequently Asked Questions: How CeremonyVerse Protects You</h2>
            <p className="mt-4 text-sm leading-6 text-[#4d403a]">Contract-first, flat-fee answers before you pay a deposit.</p>
          </div>
          <div className="mt-10 space-y-4">
            {protectsFaqItems.map((item) => (
              <details key={item.question} className="rounded-xl border border-[#e6dfd5] bg-white p-6">
                <summary className="cursor-pointer font-semibold text-[#1f1f1f]">{item.question}</summary>
                <p className="mt-4 leading-relaxed text-[#4d403a]">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <h2
            className="text-center text-3xl font-semibold text-[#1f1f1f] md:text-4xl"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Indian destination wedding Mexico FAQ
          </h2>
          <div className="mt-10 space-y-4">
            {faqItems.map((item) => (
              <details key={item.question} className="rounded-xl border border-[#e6dfd5] bg-white p-6">
                <summary className="cursor-pointer font-semibold text-[#1f1f1f]">{item.question}</summary>
                <p className="mt-4 leading-relaxed text-[#4d403a]">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#7a6841] px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2
            className="text-3xl font-semibold md:text-5xl"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Bring us the proposals before you sign them.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[#f4eee6]">
            CeremonyVerse can help organize the comparison, identify unanswered questions, and recommend the
            planning package whose included family and guest support fits what you have already completed.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/schedule/"
              className="rounded-lg bg-white px-8 py-4 text-lg font-bold text-[#1f1f1f]"
            >
              Request a Free 30-Minute Consultation
            </Link>
            <Link
              href="/buy-indian-wedding-outfits-from-india/"
              className="rounded-lg border-2 border-white px-8 py-4 text-lg font-bold text-white"
            >
              Add India Shopping
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-white px-6 py-12"><div className="mx-auto max-w-5xl"><h2 className="font-serif text-3xl font-semibold">Compare the resort before choosing the package</h2><p className="mt-4 leading-7">Review <Link className="underline" href="/resorts/moon-palace-cancun-indian-wedding/">Moon Palace Cancun</Link>, <Link className="underline" href="/resorts/hard-rock-riviera-maya-indian-wedding/">Hard Rock Riviera Maya</Link>, and <Link className="underline" href="/resorts/hyatt-inclusive-collection-indian-wedding/">Hyatt Inclusive Collection</Link>. Considering another destination? Compare <Link className="underline" href="/destinations/punta-cana-indian-wedding/">Punta Cana</Link> and <Link className="underline" href="/destinations/jamaica-indian-wedding/">Jamaica</Link> with the same events and guest count.</p></div></section>
      <PlanningNextStep />
    </main>
  );
}

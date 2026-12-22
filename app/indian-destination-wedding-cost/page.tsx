import Link from "next/link"
import { buildBreadcrumb, buildFaqSchema, buildMetadata, JsonLd } from "@/lib/seo"

export const metadata = buildMetadata({
  path: "/indian-destination-wedding-cost/",
  title: "Indian Destination Wedding Cost: Complete Budget Guide",
  description:
    "Build the complete cost of an Indian destination wedding in Mexico, Jamaica, or Punta Cana across rooms, events, vendors, planning, travel, taxes, and contingency.",
})

const costGroups = [
  {
    name: "Resort wedding events",
    items: ["Package base and included guest count", "Extra guests and extra event hours", "Private venues and venue fees", "Food, bar, stations, late-night service", "Taxes, service charges, gratuities, and overtime"],
  },
  {
    name: "Room block and family travel",
    items: ["Rooms paid or subsidized by the family", "Minimum nights and deposits", "Attrition, cancellation, and release exposure", "Flights and travel for immediate family", "Airport transfers, upgrades, and hospitality"],
  },
  {
    name: "Planning and production",
    items: ["Planning and on-site team", "Décor, Mandap, florals, furniture, and stage", "Audio, lighting, power, rigging, and dance floor", "Setup, breakdown, storage, security, permits, and insurance", "Site visits, planner travel, lodging, and added staffing"],
  },
  {
    name: "Wedding specialists",
    items: ["Photography and cinema", "DJ, MC, musicians, dhol, and entertainment", "Hair, makeup, Mehndi, and grooming", "Officiant or pandit and ceremony needs", "Stationery, content creation, child care, and special support"],
  },
  {
    name: "India sourcing and guest experience",
    items: ["Couple, family, and wedding-party outfits", "Jewelry, gifts, ceremony items, and welcome bags", "Shipping, insurance, customs, brokerage, and alterations", "Guest communication and hospitality desk", "Excursions, favors, emergency supplies, and departure support"],
  },
  {
    name: "Contingency and decisions",
    items: ["Currency movement and quote changes", "Weather moves and production changes", "Guest-count changes", "Vendor replacements and schedule changes", "A written contingency amount the family controls"],
  },
]

const resortPackageRows = [
  ["Palace Resorts Mahal Ruby", "Up to 100 guests", "Reported from $40,960", "Vacationeeze · 2026 Palace pricing", "https://vacationeeze.com/indian-south-asian-destination-weddings#resorts"],
  ["Palace Resorts Mahal Sapphire", "Up to 200 guests", "Reported from $60,550", "Vacationeeze · 2026 Palace pricing", "https://vacationeeze.com/indian-south-asian-destination-weddings#resorts"],
  ["Palace Resorts Mahal Diamond", "Up to 300 guests", "Reported from $90,190", "Vacationeeze · 2026 Palace pricing", "https://vacationeeze.com/indian-south-asian-destination-weddings#resorts"],
  ["Hyatt Inclusive Collection — Dulha & Dulhan", "Up to 79 guests; minimum 25 rooms for 3 nights / 75 room nights", "Check current official offer", "Hyatt · official offer page", "https://www.hyattinclusivecollection.com/en/special-offers/south-asian-weddings/"],
  ["Hyatt Ziva Puerto Vallarta", "About 100 guests · 4-event estimate", "Third-party estimate: $26,305", "Vacationeeze · Puerto Vallarta estimate", "https://vacationeeze.com/indian-south-asian-destination-weddings#resorts"],
  ["Hyatt Zilara Cancún", "About 100 guests · 4-event estimate", "Third-party estimate: $29,209", "Vacationeeze · Cancún estimate", "https://vacationeeze.com/indian-south-asian-destination-weddings#resorts"],
  ["Hyatt Ziva Los Cabos", "About 100 guests · 4-event estimate", "Third-party estimate: $29,229", "Vacationeeze · Los Cabos estimate", "https://vacationeeze.com/indian-south-asian-destination-weddings#resorts"],
  ["Hyatt Ziva Cap Cana", "About 100 guests · 4-event estimate", "Third-party estimate: $32,499", "Vacationeeze · Cap Cana estimate", "https://vacationeeze.com/indian-south-asian-destination-weddings#resorts"],
  ["Hyatt Ziva Rose Hall", "About 100 guests · 4-event estimate", "Third-party estimate: $33,539", "Vacationeeze · Rose Hall estimate", "https://vacationeeze.com/indian-south-asian-destination-weddings#resorts"],
  ["Hyatt Ziva Cancún", "About 100 guests · 4-event estimate", "Third-party estimate: $35,279", "Vacationeeze · Cancún estimate", "https://vacationeeze.com/indian-south-asian-destination-weddings#resorts"],
  ["El Dorado Royale & Generations Riviera Maya", "50 guests", "Reported from $19,999 (+$199 per extra adult)", "Vacationeeze · 2026 package details", "https://vacationeeze.com/indian-south-asian-destination-weddings#resorts"],
  ["Hard Rock Hotel Cancún / Riviera Maya", "Ishq program", "Custom quote event by event", "Hard Rock Weddings · official", "https://www.hardrockhotels.com/riviera-maya/weddings.aspx"],
]

const faqItems = [
  {
    question: "What is the average cost of an Indian destination wedding in Mexico?",
    answer:
      "A typical 3-day celebration for 150–200 guests ranges from $50,000 – $85,000 USD (excluding individual guest rooms and flights). However, an average is rarely decision-safe because resort tier, event hours, décor, and outside vendor fees vary sharply—and you must also account for typical 75%–80% room-block attrition clauses and outfit shipping rules (such as the US $800 threshold and 6%–18% tariffs, or Canada GST/HST plus up to 18% tariffs). Build a complete wedding-specific total from current written quotes instead of treating a headline package as the budget.",
  },
  {
    question: "Is the resort's South Asian wedding package the total cost?",
    answer:
      "Usually not. The package may cover a defined guest count, event length, menu, bar, venue, or basic setup. Extra guests, hours, spaces, upgrades, production, décor, outside vendors, planning, tax, service charges, rooms, travel, and other categories can remain separate.",
  },
  {
    question: "Should guest rooms be included in the wedding budget?",
    answer:
      "Track them even if guests pay their own rooms. Separate family-paid rooms and upgrades, guest-paid rooms, deposits, attrition exposure, concessions, and travel support. This shows both the host cost and the obligations created by the room-block contract.",
  },
  {
    question: "Does CeremonyVerse guarantee a fixed resort price?",
    answer:
      "No. Resort, room, package, venue, vendor, tax, service-charge, policy, and availability information can change. CeremonyVerse uses current written proposals and separates confirmed amounts, estimates, exclusions, and open questions before a decision.",
  },
  {
    question: "How can the $300 feasibility plan help?",
    answer:
      "The Destination Wedding Feasibility & Action Plan can review your guest count, events, budget structure, family-paid travel assumptions, cultural needs, and up to two current proposals. It identifies material gaps and next actions; it does not guarantee availability, pricing, visas, or an outcome.",
  },
]

const breadcrumbSchema = buildBreadcrumb([{ name: "Indian Destination Wedding Cost", url: "/indian-destination-wedding-cost/" }])
const faqSchema = buildFaqSchema(faqItems)
const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Indian Destination Wedding Cost: Complete Budget Guide",
  url: "https://www.ceremonyverse.com/indian-destination-wedding-cost/",
  dateModified: "2026-12-22",
}

export default function IndianDestinationWeddingCostPage() {
  return (
    <main className="min-h-screen bg-[#faf8f5] text-[#1f1f1f]">
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />
      <JsonLd id="schema-faq" data={faqSchema} />
      <JsonLd id="schema-webpage" data={webPageSchema} />

      <section className="bg-[#1f1f1f] px-6 py-24 text-center text-white sm:py-28">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c5a059]">Complete-cost framework</p>
          <h1 className="mt-4 font-serif text-5xl font-semibold !text-white sm:text-6xl">What does an Indian destination wedding really cost?</h1><p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#e8cf9d]">Updated December 2026</p><div className="mx-auto mt-6 max-w-4xl rounded-2xl border border-white/15 bg-white/5 p-6 text-left"><p className="text-sm leading-7 text-white/90">A multi-day Gujarati or Hindu destination wedding at an all-inclusive resort in Mexico typically costs $66,700 for 100 guests or $81,075 for 150 guests in host event and production spend (illustrative sample budgets including a 15% reserve), separate from guest room blocks and flights. Total costs depend on event count, vegetarian/Jain/satvik catering terms, outside-vendor fees, and AV/decor minimums.</p><p className="mt-3 text-sm leading-7 text-white/80"><span className="font-semibold text-white">Who this is for:</span> US and Canadian couples and parents comparing Mexico, Jamaica, and Punta Cana who want a realistic, line-item host budget before signing a resort room-block contract.</p></div>
          <p className="mx-auto mt-7 max-w-4xl text-lg leading-8 !text-white/80">The complete cost is the resort events plus the room-block obligations, family travel, planning, production, vendors, cultural requirements, guest support, India sourcing, tax, service charges, and contingency. A package headline is only one line in that budget.</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"><Link href="/planning-tools/budget-tracker/" className="rounded-full bg-[#c5a059] px-7 py-4 text-sm font-semibold !text-[#1f1f1f]">Open the Free Budget Tracker</Link><Link href="/schedule/?service=feasibility" className="rounded-full border border-white/55 px-7 py-4 text-sm font-semibold !text-white">Request a Free 30-Minute Consultation</Link></div>
        </div>
      </section>

      <section className="border-b border-[#e6dfd5] bg-white px-6 py-10"><div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">{[
        ["Host cost", "What the couple or family pays directly or guarantees."],
        ["Guest cost", "What guests pay for rooms, travel, documents, and personal expenses."],
        ["Contract exposure", "Deposits, attrition, cancellation, releases, change orders, and currency risk."],
      ].map(([title, text]) => <article key={title} className="rounded-xl border border-[#e6dfd5] bg-[#faf8f5] p-6"><h2 className="font-serif text-3xl font-semibold">{title}</h2><p className="mt-3 text-sm leading-6 text-[#4d403a]">{text}</p></article>)}</div></section>

      <section className="border-b border-[#e6dfd5] bg-[#faf8f5] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6841]">2026 planning benchmark</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">Typical 3-Day Wedding Budget (150–200 Guests)</h2>
            <p className="mt-5 text-lg leading-8 text-[#4d403a]">Most 3-day Indian destination weddings for 150–200 guests fall between <strong className="font-semibold text-[#1f1f1f]">$50,000 – $85,000 USD</strong> for core event production, catering, and planning (excluding individual guest accommodations and flights).</p>
          </div>
          <div className="mt-12 overflow-hidden rounded-2xl border border-[#e6dfd5] bg-white">
            <table className="w-full border-collapse text-left text-sm leading-6">
              <thead className="bg-[#1f1f1f] text-white">
                <tr>
                  <th className="p-5">Category</th>
                  <th className="p-5">Typical Range (USD)</th>
                  <th className="p-5">What It Covers</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Resort Event Fees & Venues", "$12,000 – $22,000", "Multi-day venue rentals, basic setup, lighting, sound permits, and beach/ballroom fees"],
                  ["South Asian Food & Catering", "$15,000 – $28,000", "Halal/Vegetarian/Jain buffet menus across 3 to 4 events"],
                  ["Decor, Mandap & Production", "$14,000 – $25,000", "Mandap structure, floral arrangements, stage lighting, DJ/Dhol equipment, and guest seating"],
                  ["Outside Vendor Passes", "$2,000 – $6,000", "Daily resort fees of $150–$1,000/vendor/day for non-resort photographers, hair/makeup, or priests"],
                  ["CeremonyVerse Planning", "$4,000 – $8,000", "Fixed-fee family coordination, timeline management, and local operational handoffs"],
                ].map(([category, range, details], index) => <tr key={category} className={`border-t border-[#e6dfd5] ${index % 2 === 0 ? "bg-[#faf8f5]" : "bg-white"}`}><th className="p-5 font-semibold">{category}</th><td className="p-5 font-semibold whitespace-nowrap text-[#7a6841]">{range}</td><td className="p-5 text-[#4d403a]">{details}</td></tr>)}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-b border-[#e6dfd5] bg-white px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6841]">Resort figures and estimates · December 2026</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">2026 Resort Package Comparison</h2>
            <p className="mt-5 text-lg leading-8 text-[#4d403a]">This comparison distinguishes third-party reported figures, property-specific estimates, and an official package page. A third-party estimate is <strong className="font-semibold text-[#1f1f1f]">not an official resort starting price or a custom quote</strong>. Terms, dates, guest counts, room blocks, taxes, and availability can change; confirm the complete scope directly with the property.</p>
          </div>
          <div className="mt-12 overflow-x-auto rounded-2xl border border-[#e6dfd5] bg-white" role="region" aria-label="Scrollable resort package comparison" tabIndex={0}>
            <table className="w-full min-w-[900px] border-collapse text-left text-sm leading-6">
              <thead className="bg-[#1f1f1f] text-white">
                <tr>
                  <th scope="col" className="p-5">Resort / Package</th>
                  <th scope="col" className="p-5">Guest Count / Program</th>
                  <th scope="col" className="p-5">Reported Figure / Estimate (USD)</th>
                  <th scope="col" className="p-5">Direct Source</th>
                </tr>
              </thead>
              <tbody>
                {resortPackageRows.map(([resort, guests, price, sourceLabel, sourceUrl], index) => (
                  <tr key={resort} className={`border-t border-[#e6dfd5] ${index % 2 === 0 ? "bg-[#faf8f5]" : "bg-white"}`}>
                    <th scope="row" className="p-5 font-semibold">{resort}</th>
                    <td className="p-5 text-[#4d403a]">{guests}</td>
                    <td className="p-5 font-semibold text-[#7a6841]">{price}</td>
                    <td className="p-5"><a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#7a6841] underline underline-offset-4">{sourceLabel}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-6 text-[#5e4a40]">On mobile, scroll the comparison horizontally to reach every property and source link.</p>
          <div className="mt-6 rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-6 text-sm leading-6 text-[#4d403a]">
            <p><strong className="font-semibold text-[#1f1f1f]">Sources &amp; Methodology:</strong> Each row links to the cited source. The Palace and El Dorado / Generations figures are reported in Vacationeeze&apos;s <a href="https://vacationeeze.com/indian-south-asian-destination-weddings#resorts" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#7a6841] underline underline-offset-4">2026 resort comparison</a>, updated December 11, 2026; they are third-party reported package figures, not resort quotes verified by CeremonyVerse. Each Hyatt Ziva or Zilara row is a separate third-party estimate for that named property, approximately 100 guests, and a four-event program—it is not Hyatt&apos;s universal published starting price. The official Hyatt Dulha &amp; Dulhan offer has a separate link in its row; consult that page for the current promotional price and participating-property terms rather than treating third-party estimates as the Hyatt offer. Hard Rock&apos;s row links to its wedding page, which does not publish a set South Asian package price. Amounts may exclude production, outside-vendor costs, taxes, service charges, and rooms as described by the source; request current itemized proposals. Firsthand CeremonyVerse family experience comes solely from Mini&apos;s three real Mexico family weddings (Hard Rock Cancún 2019, Generations Riviera Maya 2023, and Royalton 2024).</p>
            <p className="mt-3">Use these starting points inside our free{" "}
              <Link href="/planning-tools/budget-tracker/" className="font-semibold text-[#7a6841] underline underline-offset-4">Budget Calculator</Link>, compare property fit with the{" "}
              <Link href="/nri-gujarati-wedding-planning-guide/" className="font-semibold text-[#7a6841] underline underline-offset-4">Resort Strategy Matcher</Link>, or book the{" "}
              <Link href="/pricing/" className="font-semibold text-[#7a6841] underline underline-offset-4">$300 Feasibility &amp; Action Plan</Link>{" "}
              for a written review of up to two live resort proposals.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-24"><div className="mx-auto max-w-6xl"><div className="mx-auto max-w-3xl text-center"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6841]">One budget, six groups</p><h2 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">Which cost categories belong in the total?</h2><p className="mt-5 text-lg leading-8 text-[#4d403a]">Enter current written numbers where you have them. Mark everything else estimated, excluded, or unanswered so it cannot quietly disappear from the decision.</p></div><div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{costGroups.map((group) => <article key={group.name} className="rounded-2xl border border-[#e6dfd5] bg-white p-8"><h3 className="font-serif text-3xl font-semibold">{group.name}</h3><ul className="mt-6 space-y-3 text-sm leading-6 text-[#4d403a]">{group.items.map((item) => <li key={item} className="flex gap-3"><span aria-hidden="true" className="text-[#7a6841]">✓</span><span>{item}</span></li>)}</ul></article>)}</div></div></section>

      <section className="bg-white px-6 py-20 sm:py-24"><div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr]"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6841]">Normalize before comparing</p><h2 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">Why do two resort totals mislead families?</h2><p className="mt-5 leading-7 text-[#4d403a]">One proposal may include tax while another does not. One may include a basic event for 50 guests while another prices 150. One may show a ballroom but omit production. Build both versions with the same assumptions before calling either one less expensive.</p><Link href="/planning-tools/" className="mt-7 inline-flex rounded-full bg-[#7a6841] px-6 py-3 text-sm font-semibold text-white">Compare Two Resort Proposals</Link></div><div className="overflow-hidden rounded-2xl border border-[#e6dfd5]"><table className="w-full border-collapse text-left text-sm leading-6"><thead className="bg-[#1f1f1f] text-white"><tr><th className="p-5">Normalize</th><th className="p-5">Use the same assumption</th></tr></thead><tbody>{[
        ["Guests and rooms", "Guest count, room nights, occupancy, family-paid rooms, and event-access rules"],
        ["Events", "Same event list, duration, venues, meal periods, bar, and added-guest count"],
        ["Production", "Same Mandap, stage, dance floor, audio, lighting, power, rigging, setup, and breakdown"],
        ["Outside costs", "Same planner, vendors, travel, décor, transfers, outfits, welcome items, tax, service charges, and contingency"],
        ["Contract risk", "Same treatment of deposits, attrition, cancellation, currency, weather moves, and change orders"],
      ].map(([left, right], index) => <tr key={left} className={`border-t border-[#e6dfd5] ${index % 2 === 0 ? "bg-[#faf8f5]" : "bg-white"}`}><th className="p-5 font-semibold">{left}</th><td className="p-5 text-[#4d403a]">{right}</td></tr>)}</tbody></table></div></div></section>

      <section className="bg-[#f4eee4] px-6 py-20 sm:py-24"><div className="mx-auto max-w-6xl"><div className="grid gap-6 lg:grid-cols-3">{[
        ["Budget tracker", "/planning-tools/budget-tracker/", "Track estimated and actual costs by category and see what’s left in your budget."],
        ["Guest list manager", "/planning-tools/guest-list/", "Track guest details, RSVP status, party size, and notes in one place."],
        ["Room-block guide", "/indian-wedding-room-block-mexico/", "Understand deposits, attrition, concessions, cut-off dates, and provider responsibilities."],
      ].map(([title, href, text]) => <article key={href} className="flex flex-col rounded-2xl border border-[#d9cfbf] bg-white p-8"><h2 className="font-serif text-3xl font-semibold">{title}</h2><p className="mt-4 flex-1 leading-7 text-[#4d403a]">{text}</p><Link href={href} className="mt-6 font-semibold text-[#7a6841] underline underline-offset-4">Open this resource</Link></article>)}</div></div></section>

      <section className="px-6 py-20 sm:py-24"><div className="mx-auto max-w-5xl"><div className="text-center"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6841]">Cost FAQ</p><h2 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">Answers before you set the target</h2></div><div className="mt-10 grid gap-5 md:grid-cols-2">{faqItems.map((faq) => <article key={faq.question} className="rounded-2xl border border-[#e6dfd5] bg-white p-8"><h3 className="font-serif text-2xl font-semibold">{faq.question}</h3><p className="mt-4 leading-7 text-[#4d403a]">{faq.answer}</p></article>)}</div><p className="mt-8 text-sm leading-6 text-[#5e4a40]">Reviewed December 22, 2026. Prices, availability, taxes, service charges, exchange rates, vendor rules, and resort terms can change. Use current written proposals and qualified legal, tax, insurance, immigration, or travel professionals where appropriate.</p></div></section>

      <section className="bg-[#7a6841] px-6 py-20 text-center text-white"><div className="mx-auto max-w-3xl"><h2 className="font-serif text-4xl font-semibold !text-white sm:text-5xl">Turn the budget into a decision</h2><p className="mt-5 text-lg leading-8 !text-white/85">Start with the free planning tools. If you need a written review of your guest count, events, travel obligations, and up to two current proposals, begin with the free consultation and optional $300 feasibility plan.</p><Link href="/schedule/?service=feasibility" className="mt-8 inline-flex rounded-full bg-white px-8 py-4 text-sm font-semibold !text-[#1f1f1f]">Request a Free 30-Minute Consultation</Link></div></section>
    </main>
  )
}

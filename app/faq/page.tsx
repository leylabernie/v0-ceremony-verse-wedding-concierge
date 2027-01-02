import Link from "next/link"
import { buildBreadcrumb, buildFaqSchema, buildMetadata, JsonLd } from "@/lib/seo"
import { YOUTUBE_CHANNEL_URL } from "@/lib/youtube"

export const metadata = buildMetadata({
  path: "/faq/",
  title: "Destination Wedding Planning & India Outfit Sourcing FAQ",
  description: "Answers about Gujarati and Hindu destination-wedding planning in Mexico, Jamaica, and Punta Cana, provider responsibilities, pricing, and optional India outfit sourcing.",
})

const faqItems = [
  { question: "Where does CeremonyVerse currently plan destination weddings?", answer: "Current destination-wedding positioning includes Mexico, Jamaica, and Punta Cana for families throughout the United States and Canada. Availability and the selected destination team are confirmed in writing." },
  { question: "Who handles the wedding at the destination?", answer: "CeremonyVerse is the family-facing coordinator. The contracted destination team handles agreed local planning and on-site execution. Resorts and qualified providers control their own contracts, bookings, payments, and services." },
  { question: "Is a resort package the complete wedding cost?", answer: "Usually not. Extra guests, event hours, private venues, food, production, décor, vendors, planning, rooms, travel, taxes, service charges, cultural requirements, and contingency may be separate." },
  { question: "Is the first consultation free?", answer: "Yes. The first 30-minute consultation is free. No payment or contract is required. Paid planning, the $300 feasibility plan, and India sourcing are separate services offered after written terms are reviewed." },
  { question: "When is the $300 fee credited?", answer: "When an eligible CeremonyVerse destination-planning contract is signed within 30 days after the written plan is delivered, the full $300 is credited toward the CeremonyVerse planning service fee. It does not apply to third-party charges." },
  { question: "Can India outfit sourcing be purchased separately?", answer: "Yes. India wedding-outfit sourcing is a separate paid service and may also be added to a destination-planning scope. Standalone ceremonial-item sourcing is paused until operational requirements are verified." },
  { question: "What can CeremonyVerse help source?", answer: "Depending on vendor availability and the signed scope, CeremonyVerse can help coordinate bridal and groom outfits, wedding-party and family outfits, sarees, blouses, jewelry, approved gifts, welcome-bag pieces, and related accessories." },
  { question: "Are products and shipping included in the sourcing fee?", answer: "No. Products, tailoring, carrier charges, insurance, customs duties, taxes, brokerage, and local alterations are separate unless signed terms expressly include them." },
  { question: "Can Mexico all-inclusive resorts cook Gujarati and Hindu wedding food, or allow outside caterers?", answer: "Most resorts require food served on site to be prepared in their own kitchens, and many have successfully prepared Indian menus when full recipes, pure-vegetarian or Jain requirements, and tastings are documented early. Outside chefs and caterers are only possible where the specific resort approves them in writing. Confirm every food rule in the resort's current written event contract." },
  { question: "What hidden fees come with a multi-day Indian wedding at a Cancún resort?", answer: "Beyond the package price, plan for a private-event minimum per event, outside-vendor fees, Sangeet production and staging, setup and overtime charges, day passes for guests staying elsewhere, and taxes and service charges. Request a written, itemized estimate for every event day before signing — the resort's current written proposal controls all actual fees." },
  { question: "Can CeremonyVerse copy a designer outfit?", answer: "No. CeremonyVerse does not sell unauthorized replicas or counterfeit labels. References may be used to understand silhouette, color, and overall preferences before original options are researched." },
  { question: "Why should I book a new company for the most important party of my life?", answer: "Only with eyes open, and only under the Founding Families structure, whose terms are exact: eligibility is the first five signed destination-planning contracts, confirmed in the signed written agreement; you work directly with Mini as your single family-facing contact; a written line-item audit of your resort proposal is included before you sign a resort contract; the full $300 Feasibility fee is credited toward planning if you sign an eligible contract within 30 days of the written plan; and responsibilities for Mini, the Contracted On-Site Mexico Execution Team, the resort, vendors, and your family are named in writing before paid work begins. Any fee adjustment is stated as an exact dollar amount in the agreement before signing — there is no vague discount promise. Once the five places are filled, the honest answer is that an established planner may be the better buy. We would rather tell you that than pretend the trade-off doesn't exist." },
  { question: "Are the photos on this site from real CeremonyVerse weddings?", answer: "Today, the event photography on this site is from the family wedding Mini planned — labeled as such everywhere it appears, because that wedding is the company's origin, not its client list. Founding Family weddings will replace it over the coming year, with each family's written permission. We will never pass off a stock photo or someone else's wedding as client work." },
  { question: "Why is the $300 Feasibility & Action Plan a paid service?", answer: "The $300 fee compensates the dedicated 60-minute working session, review of your budget and guest-cost worksheets, line-by-line review of up to two current resort or planner proposals if available, two guest-count or budget scenarios where they clarify the decision, a written action brief naming cost gaps, decision owners, and next questions to ask, and a 20-minute follow-up to clarify the brief. It is non-refundable once work begins. When you sign an eligible CeremonyVerse destination-planning contract within 30 days after the written plan is delivered, the full $300 is 100% credited toward your CeremonyVerse planning service fee and does not apply to resort, vendor, or other third-party charges. The first 30-minute consultation remains free and no paid plan is required to ask whether the service fits." },
  { question: "How do you verify strict Jain or satvik catering before we sign a resort contract?", answer: "Jain and satvik requirements are verified dish by dish in writing with the resort's culinary team before proposals are compared. We document exact dishes, ingredients, and preparation for each event, confirm whether separate utensils, cookware, preparation surfaces, and frying oil can be provided, review tasting rules, and record whether an outside specialist may advise or collaborate under the resort's explicit written permission. Those written confirmations become part of the proposal review so families know what the kitchen will and will not prepare before signing." },
  { question: "Who handles our travel and room-block payments?", answer: "Guest travel and room-block bookings and payments are handled off-platform by our ARC-accredited host travel provider via OutsideAgents.com — Florida Seller of Travel FST ST15578, California Seller of Travel 2090937-50, and Washington UBI 603189022. CeremonyVerse coordinates family-side questions, guest information, and resort-comparison scope, but resorts and the named travel provider control their own contracts, rates, availability, and payment processing. Your CeremonyVerse service fees are invoiced separately via secure Stripe checkout and are not room-block commissions." },
  { question: "Can you review our resort proposal before we sign?", answer: "Yes — pre-signing review is the core purpose of the optional $300 Feasibility & Action Plan. After the free 30-minute consultation, we audit up to two current resort proposals line by line for private-event minimums per event, outside-vendor fees ($800–$1,500+ per vendor and required 3-night room minimums), in-house AV and mandap monopolies, setup and overtime charges, day passes for guests staying elsewhere, taxes and service charges, attrition and cancellation terms, and price-match and comp-night thresholds. You receive the written gaps and next questions before signing." },
  { question: "Can India outfit sourcing be booked without destination planning?", answer: "Yes. India wedding-outfit sourcing is available standalone: $150 Groom Outfit Sourcing (one groom outfit; outfit cost, stitching, and shipping are the client's responsibility), $200 Bridal Lehenga Sourcing (one bridal lehenga with free jewelry recommendations; lehenga cost, stitching, and shipping are the client's responsibility), $799 Guided Family Sourcing (bride, groom, parents, and two siblings), or $2,499 Full Bridal Concierge (bride, groom, bridal party, and family for three events). Every tier is a flat sourcing/styling service fee only — garment cost is separate, paid direct to India at India prices. Products, carrier charges, insurance, customs duties, taxes, brokerage, and local alterations are separately itemized for all tiers. Any tier may also be added to a destination-planning scope." },
]

const faqSchema = buildFaqSchema(faqItems)
const breadcrumb = buildBreadcrumb([{ name: "FAQ", url: "/faq/" }])

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-[#faf8f5] text-[#1f1f1f]">
      <JsonLd id="faq-schema" data={faqSchema} />
      <JsonLd id="breadcrumb-schema" data={breadcrumb} />
      <section className="px-6 pb-16 pt-32 text-center sm:pb-24 sm:pt-40">
        <div className="mx-auto max-w-4xl">
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.25em] text-[#7a6841]">The Trust Center</p>
          <h1 className="mb-6 font-serif text-4xl font-semibold sm:text-5xl lg:text-6xl">Your Questions, Answered</h1>
          <p className="mx-auto max-w-2xl text-lg leading-8 text-[#4d403a]">Clear answers about Mexico, Jamaica, and Punta Cana planning, provider responsibilities, the free consultation, public starting fees, and optional paid India outfit sourcing.</p>
          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-7 text-[#4d403a]">
            Many of these answers also exist as short video on the{" "}
            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="me noopener noreferrer"
              className="font-semibold text-[#7a6841] underline"
            >
              CeremonyVerse YouTube channel
            </a>
            .
          </p>
        </div>
      </section>
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {faqItems.map((faq) => (
              <article key={faq.question} className="flex min-h-[260px] flex-col rounded-2xl border border-[#e6dfd5] bg-white p-8 transition-shadow hover:shadow-lg sm:p-10">
                <h2 className="mb-6 font-serif text-xl font-semibold leading-snug sm:text-2xl">{faq.question}</h2>
                <p className="flex-1 leading-7 text-[#4d403a]">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#7a6841] px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl font-semibold sm:text-5xl">Bring your specific wedding questions</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/85">The first 30-minute consultation is free. CeremonyVerse will explain what it can handle, what belongs with other providers, and the clearest next step.</p>
          <Link href="/schedule/?from=faq-final" className="mt-8 inline-flex rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#1f1f1f]">Schedule Free Consultation</Link>
        </div>
      </section>
    </main>
  )
}

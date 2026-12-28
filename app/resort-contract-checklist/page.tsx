import Link from "next/link"
import { ResortContractChecklistClient } from "@/components/resort-contract-checklist-client"
import { buildBreadcrumb, buildFaqSchema, buildMetadata, JsonLd } from "@/lib/seo"
import { RESORT_CONTRACT_CHECKLIST_ITEMS } from "@/lib/resort-contract-checklist"

const path = "/resort-contract-checklist/"
const description =
  "Free 12-Point Mexico & Caribbean Resort Contract Trap Checklist for Indian weddings: room-block attrition, outside mandap and decorator day passes, open-flame Havan permits, indoor rain backups, and Jain/satvik kitchen terms."

export const metadata = buildMetadata({
  path,
  title: "12-Point Resort Contract Trap Checklist (Indian Weddings)",
  description,
  image: "/images/proof/family-destination-baarat.webp",
  keywords: [
    "resort contract checklist Indian wedding",
    "Mexico resort attrition clause Indian wedding",
    "outside mandap vendor fee Cancun resort",
    "open flame Havan permit all inclusive resort",
    "Jain satvik wedding catering contract checklist",
  ],
})

const faqs = [
  {
    question: "Is the 12-Point Resort Contract Trap Checklist really free?",
    answer:
      "Yes. Enter your name (optional), email or WhatsApp, target destination, and estimated guest count to unlock all 12 contract clauses immediately on-screen with printable checkboxes — no payment or contract required.",
  },
  {
    question: "Which destinations does this checklist cover?",
    answer:
      "The 12 points apply directly to all-inclusive and group resort proposals across Cancún, Riviera Maya, Los Cabos, Jamaica, and Punta Cana (Dominican Republic) for Gujarati and Hindu multi-day celebrations.",
  },
  {
    question: "Why does CeremonyVerse emphasize written addenda over verbal assurances?",
    answer:
      "Mini Patel learned across three family destination weddings in Mexico — Hard Rock Hotel Cancún (2019), Generations Riviera Maya (Feb 2023), and Royalton (2024) — that verbal promises about mandap staging, Baraat horses, Jain kitchens, and day passes routinely turn into unquoted charges unless written into the contract before signing.",
  },
  {
    question: "What if I want someone to review my actual resort proposal?",
    answer:
      "Start with a free 30-minute consultation to talk through your open questions, or book the optional $300 Destination Wedding Feasibility & Action Plan to review up to two current proposals line by line in writing (100% credited toward an eligible planning contract signed within 30 days of delivery).",
  },
]

const breadcrumbSchema = buildBreadcrumb([
  { name: "Planning Tools", url: "/planning-tools/" },
  { name: "Resort Contract Checklist", url: path },
])

const checklistSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "12-Point Mexico & Caribbean Resort Contract Trap Checklist for Indian Weddings",
  url: `https://www.ceremonyverse.com${path}`,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "All",
  isAccessibleForFree: true,
  description,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
}

const faqSchema = buildFaqSchema(faqs)

export default function ResortContractChecklistPage() {
  return (
    <main className="min-h-screen bg-[#faf8f5] text-[#1f1f1f]">
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />
      <JsonLd id="schema-tool" data={checklistSchema} />
      <JsonLd id="schema-faq" data={faqSchema} />

      <section className="bg-[#1f1f1f] px-6 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#c5a059]">
            Free Indian destination wedding resource · Mexico &amp; Caribbean
          </p>
          <h1 className="font-serif text-4xl font-semibold leading-tight !text-white sm:text-6xl">
            12-Point Mexico &amp; Caribbean Resort Contract Trap Checklist for Indian Weddings
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 !text-white/80">
            Don&apos;t sign a group room-block or wedding proposal on verbal promises. Check these 12 clauses —
            covering room-block attrition, outside mandap and decorator day passes, open-flame Havan permits, indoor
            rain backups, and custom vegetarian, Jain, and satvik kitchen terms — before you pay a deposit.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
        <ResortContractChecklistClient />
      </section>

      <section className="border-y border-[#e6dfd5] bg-white px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6841]">
              Why these 12 points matter
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
              Built from three real family weddings in Mexico
            </h2>
            <p className="mt-4 text-base leading-7 text-[#4d403a]">
              These {RESORT_CONTRACT_CHECKLIST_ITEMS.length} checkpoints come from Mini Patel&apos;s own family
              celebrations at Hard Rock Hotel Cancún (2019), Generations Riviera Maya (February 2023), and Royalton
              (2024) — not client projects or testimonials. Each item targets a cost or rule families commonly miss
              until after the deposit clears.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Room-block attrition", "Minimum fill %, drop dates, and building proximity for grandparents."],
              ["Mandap & vendor passes", "Outside decorator fees, mandatory staging specs, and vendor meals."],
              ["Havan & rain backups", "Written open-flame kund permits and named indoor ballroom capacities."],
              ["Jain & satvik kitchens", "Dedicated cookware, no onion/garlic/root veg, and outside-chef rules."],
            ].map(([title, body]) => (
              <article key={title} className="rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-6">
                <h3 className="font-serif text-xl font-semibold text-[#1f1f1f]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#4d403a]">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center font-serif text-3xl font-semibold sm:text-4xl">
            Frequently asked questions
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {faqs.map((faq) => (
              <article key={faq.question} className="rounded-2xl border border-[#e6dfd5] bg-white p-7">
                <h3 className="font-serif text-2xl font-semibold">{faq.question}</h3>
                <p className="mt-3 leading-7 text-[#4d403a]">{faq.answer}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-4 text-sm font-semibold text-[#7a6841]">
            <Link href="/planning-tools/budget-tracker/" className="underline underline-offset-4">
              Budget Calculator
            </Link>
            <Link href="/planning-tools/strategy-matcher/" className="underline underline-offset-4">
              Resort Strategy Matcher
            </Link>
            <Link href="/resorts/hard-rock-cancun-vs-generations-riviera-maya/" className="underline underline-offset-4">
              Hard Rock Cancún vs. Generations Riviera Maya
            </Link>
            <Link href="/pricing/" className="underline underline-offset-4">
              $300 Feasibility Plan &amp; Pricing
            </Link>
          </div>
          <p className="mt-8 text-center text-xs leading-5 text-[#5e4a40]">
            CeremonyVerse Travel is an independent affiliate of A.S.A.P. Cruises Inc. / OutsideAgents.com (Florida
            Seller of Travel No. FST ST15578 · California Seller of Travel No. 2090937-50 · Washington UBID No.
            603189022). Resort, vendor, and policy terms can change; always confirm current terms in your signed
            contract.
          </p>
        </div>
      </section>
    </main>
  )
}

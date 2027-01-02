import Image from "next/image";
import Link from "next/link";
import { NorthAmericaCoverage } from "@/components/north-america-coverage";
import { buildMetadata, buildServiceSchema, buildBreadcrumb, buildFaqSchema, JsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  path: "/indian-wedding-shopping-new-york/",
  title: "Indian Wedding Shopping from India — New York",
  description: "New York City, Long Island, and Westchester families can source bridal, groom, and family wedding outfits from India with live review and delivery coordination.",
  authorName: "Mini",
});

const serviceSchema = buildServiceSchema({
  name: "New York Indian Wedding Sourcing Service",
  description: "Indian wedding outfit sourcing for NRI families in New York — NYC, Long Island, Westchester, Albany, Buffalo — with US delivery.",
  url: "/indian-wedding-shopping-new-york/",
  category: "Indian Wedding Shopping — New York",
  areaServed: "New York, United States",
});

const breadcrumbSchema = buildBreadcrumb([
  { name: "New York NRI Families", url: "/indian-wedding-shopping-new-york/" },
]);

const nyFaqs = [
  {
    question: "Should we compare Jackson Heights and Hicksville quotes with an India option?",
    answer:
      "Yes. If you have collected written quotes around 74th Street and Roosevelt Avenue in Jackson Heights, Queens, or the Hicksville corridor on Long Island, CeremonyVerse organizes those quotes side-by-side with a documented India option — each with written specifications, price components, lead time, customization terms, and available remedy terms. No savings percentage is promised.",
  },
  {
    question: "Our family is split between Queens and Long Island — how is approval kept together?",
    answer:
      "When relatives are spread between Jackson Heights, Hicksville, Manhattan, Westchester, Albany, and Buffalo, one coordinator maintains dated measurement and approval records, coordinates eligible pre-shipping review when the vendor and item allow it, and hands off tracked shipment to each New York delivery address. Carrier and customs dates remain estimates.",
  },
  {
    question: "How far ahead should we book New York tailors for alterations?",
    answer:
      "Shops that handle Indian garment alterations around Jackson Heights, Hicksville, and Edison day-trip routes are busiest April–June and October–November. CeremonyVerse builds a 14–21 day alteration buffer into the delivery plan and documents who owns fit after carrier handoff, so you are not relying on a last-week appointment.",
  },
];

const faqSchema = buildFaqSchema(nyFaqs);

export default function NewYorkPage() {
  return (
    <>
      <JsonLd id="schema-service" data={serviceSchema} />
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />
      <JsonLd id="schema-faq" data={faqSchema} />
    
      <main className="bg-white">
        <div className="relative bg-stone-900 text-white py-24">
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src="/images/hero-lehenga.webp" 
              alt="Indian wedding shopping in New York"
              fill
              className="object-cover opacity-40"
              sizes="100vw"
            />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Indian Wedding Shopping from India <br/>for New York Families
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Compare India-sourced bridal lehengas, sherwanis, and family outfits with New York options using itemized costs, eligible live review, and delivery coordination.
            </p>
            <Link
              href="/contact/?service=india&from=sourcing-page"
              className="inline-block bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-8 rounded-full transition-colors"
            >
              Request a Free 30-Minute Consultation
            </Link>
          </div>
        </div>

        <NorthAmericaCoverage guideName="New York" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="prose prose-lg mx-auto text-stone-700">
            <h2 className="text-3xl font-bold text-stone-900 mb-6">Wedding Outfit Coordination for New York Families</h2>
            <p className="mb-6">
              Families can shop locally in <strong>Jackson Heights, Queens, and Hicksville</strong> or compare those options with remote India sourcing. CeremonyVerse organizes the second path for the full wedding wardrobe: bride, groom, wedding party, parents, siblings, and ceremony-specific looks.
            </p>
            <p className="mb-8">
              In the New York area, South Asian bridal shopping concentrates around two corridors: Jackson Heights in Queens (74th Street and Roosevelt Avenue) and Hicksville on Long Island. Both are busy on weekends, parking and traffic around high-demand dates add hours to a shopping day, and no single showroom reliably stocks the full size, color, and ceremony set for a multi-household order.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-10">
              <div className="bg-stone-50 p-6 rounded-lg border border-stone-200">
                <h3 className="font-semibold text-stone-900 mb-2">Jackson Heights &amp; Hicksville vs. remote India sourcing</h3>
                <p className="text-stone-700">Many New York families visit shops around Jackson Heights or drive to Hicksville to see fabrics, zari, and embroidery in person. For a multi-day wedding with custom requirements across bride, groom, parents, and siblings, one local showroom may not have the exact size, color story, or ceremony set. CeremonyVerse lets you place a written Jackson Heights or Hicksville quote next to an itemized India option (product + $150/$200/$799/$2,499 tier + shipping + customs estimate) without assuming either path is uniformly better. No store addresses or savings guarantees are listed because inventory shifts seasonally.</p>
              </div>
              <div className="bg-stone-50 p-6 rounded-lg border border-stone-200">
                <h3 className="font-semibold text-stone-900 mb-2">Split households: Queens, Long Island, Westchester</h3>
                <p className="text-stone-700">When relatives are spread between Jackson Heights, Hicksville, Manhattan, Westchester, Albany, and Buffalo, approvals happen over photos and group chats and measurements get re-taken at different shops. One dated measurement and approval record keeps style, color, and fit decisions together instead of scattered across messages.</p>
              </div>
              <div className="bg-stone-50 p-6 rounded-lg border border-stone-200">
                <h3 className="font-semibold text-stone-900 mb-2">Alteration buffers with New York-area tailors</h3>
                <p className="text-stone-700">Bridal blouse take-ins, lehenga hemming, and sherwani adjustments are typically finished locally in New York after delivery. Shops that handle Indian garment alterations around Jackson Heights, Hicksville, and along common Edison day-trip routes are busiest April–June and October–November. CeremonyVerse builds a 14–21 day alteration buffer into the delivery plan and documents who owns fit after carrier handoff.</p>
              </div>
              <div className="bg-stone-50 p-6 rounded-lg border border-stone-200">
                <h3 className="font-semibold text-stone-900 mb-2">How New York markups compare to a documented India estimate</h3>
                <p className="text-stone-700">New York boutiques carry Manhattan- and Long Island-area overhead for imported inventory and in-store service. India sourcing shifts that cost structure to vendor price plus CeremonyVerse’s flat service tier ($150 Groom Outfit Sourcing, $200 Bridal Lehenga Sourcing, $799 Guided Family Sourcing, or $2,499 Full Bridal Concierge), plus shipment, insurance, customs duties, taxes, brokerage, and local alterations. Both paths vary by item and season, and neither is uniformly cheaper. The comparison is organized as line items with written terms, not a guaranteed saving.</p>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-stone-900 mt-8 mb-4">How We Help New York Families</h3>
            <ul className="list-disc pl-6 space-y-2 mb-8">
              <li>Scheduled around Eastern Time so Queens, Long Island, and Westchester households can join the same eligible live review</li>
              <li>Shared style, color, measurement, and approval records across all households</li>
              <li>Order timelines organized across wedding ceremonies with dated approvals</li>
              <li>Available in-scope pre-shipping review and tracked-delivery coordination to each New York address</li>
            </ul>

            <div className="rounded-lg border border-stone-200 bg-stone-50 p-6">
              <h3 className="text-2xl font-bold text-stone-900 mb-3">Looking only for a bridal lehenga?</h3>
              <p className="mb-3">
                Our NY–NJ bridal-wear guide focuses specifically on comparing local bridal shopping with custom lehenga sourcing from India.
              </p>
              <Link className="font-semibold text-amber-700 underline underline-offset-4" href="/indian-bridal-wear-new-york-new-jersey/">
                Read the NY &amp; NJ bridal-wear guide
              </Link>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-bold text-stone-900 mb-4">Frequently Asked Questions for New York Families</h3>
              <div className="space-y-4">
                {nyFaqs.map((faq) => (
                  <div key={faq.question} className="border-b border-stone-200 pb-4">
                    <p className="font-semibold text-stone-900">{faq.question}</p>
                    <p className="text-stone-700 mt-2">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mt-12 text-center">
              <Link
                href="/contact/?service=india&from=sourcing-page"
                className="inline-block bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-8 rounded-full transition-colors"
              >
                Start Your Shopping Journey
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

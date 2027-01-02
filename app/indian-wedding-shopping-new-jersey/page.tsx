import Image from "next/image";
import Link from "next/link";
import { NorthAmericaCoverage } from "@/components/north-america-coverage";
import { buildMetadata, buildServiceSchema, buildBreadcrumb, buildFaqSchema, JsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  path: "/indian-wedding-shopping-new-jersey/",
  title: "Indian Wedding Shopping from India — New Jersey",
  description: "New Jersey families in Edison, Iselin, and beyond can source bridal, groom, and family wedding outfits from India with live review and delivery coordination.",
  authorName: "Mini",
});

const serviceSchema = buildServiceSchema({
  name: "New Jersey Indian Wedding Sourcing Service",
  description: "Indian wedding outfit sourcing for NRI families in New Jersey — Edison, Jersey City, Princeton, Iselin, Parsippany — with US delivery.",
  url: "/indian-wedding-shopping-new-jersey/",
  category: "Indian Wedding Shopping — New Jersey",
  areaServed: "New Jersey, United States",
});

const breadcrumbSchema = buildBreadcrumb([
  { name: "New Jersey NRI Families", url: "/indian-wedding-shopping-new-jersey/" },
]);

const njFaqs = [
  {
    question: "Can we compare Oak Tree Road showroom quotes with an India option in writing?",
    answer:
      "Yes. If you have collected written quotes along Oak Tree Road in Edison or Iselin’s India Square, CeremonyVerse organizes those quotes side-by-side with a documented India option — each with written specifications, price components, lead time, customization terms, and available remedy terms — so the trade-offs are visible before payment. No savings percentage is promised.",
  },
  {
    question: "What if our family is split between Edison and Jersey City?",
    answer:
      "When relatives are spread between Edison, Iselin, Jersey City, Princeton, and Parsippany, one coordinator maintains dated measurement and approval records, coordinates available pre-shipping review when the vendor and item allow it, and hands off tracked shipment to each New Jersey delivery address. Carrier and customs dates remain estimates.",
  },
  {
    question: "How far ahead should we book New Jersey tailors for alterations?",
    answer:
      "Shops that handle Indian garment alterations along Oak Tree Road, India Square, and Newark Avenue in Jersey City are busiest April–June and October–November. CeremonyVerse builds a 14–21 day alteration buffer into the delivery plan and documents who owns fit after carrier handoff, so you are not relying on a last-week appointment.",
  },
];

const faqSchema = buildFaqSchema(njFaqs);

export default function NewJerseyPage() {
  return (
    <>
      <JsonLd id="schema-service" data={serviceSchema} />
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />
      <JsonLd id="schema-faq" data={faqSchema} />
    
      <main className="bg-white">
        {/* Hero Section */}
        <div className="relative bg-stone-900 text-white py-24">
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src="/images/hero-lehenga.webp" 
              alt="Indian wedding shopping in New Jersey"
              fill
              className="object-cover opacity-40"
              sizes="100vw"
            />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Indian Wedding Shopping from India <br/>for New Jersey Families
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Compare India-sourced bridal lehengas, sherwanis, and family outfits with New Jersey options using itemized costs, eligible live review, and delivery coordination.
            </p>
            <Link
              href="/contact/?service=india&from=sourcing-page"
              className="inline-block bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-8 rounded-full transition-colors"
            >
              Request a Free 30-Minute Consultation
            </Link>
          </div>
        </div>

        <NorthAmericaCoverage guideName="New Jersey" />

        {/* Local context — Oak Tree Road / India Square / Newark Avenue */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="prose prose-lg mx-auto text-stone-700">
            <h2 className="text-3xl font-bold text-stone-900 mb-6">Wedding Outfit Coordination for New Jersey Families</h2>
            <p className="mb-6">
              Families in <strong>Edison, Iselin, Jersey City, Princeton, and Parsippany</strong> can shop locally or compare those options with remote India sourcing. CeremonyVerse organizes the second path for the full wedding wardrobe: bride, groom, wedding party, parents, siblings, and ceremony-specific looks.
            </p>
            <p className="mb-8">
              In New Jersey, two corridors concentrate South Asian bridal shopping: Oak Tree Road straddling Edison and Iselin (often called India Square) and Newark Avenue in Jersey City. Both corridors get crowded on weekends, and a single showroom rarely carries the full size, color, and ceremony set for a 12-person family order. That is where a single documented comparison helps.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-10">
              <div className="bg-stone-50 p-6 rounded-lg border border-stone-200">
                <h3 className="font-semibold text-stone-900 mb-2">Oak Tree Road &amp; India Square vs. remote India sourcing</h3>
                <p className="text-stone-700">Many New Jersey families browse showrooms along Oak Tree Road in Edison and India Square in Iselin to see fabrics in person. For a multi-day Gujarati or Hindu wedding with custom requirements across bride, groom, parents, and siblings, one local showroom may not have the exact size, color story, or ceremony set. CeremonyVerse lets you compare a written Oak Tree Road quote next to an itemized India option (product + $150/$200/$799/$2,499 tier + shipping + customs estimate) without assuming either path is uniformly better. No store addresses or savings guarantees are listed because inventory and availability change frequently.</p>
              </div>
              <div className="bg-stone-50 p-6 rounded-lg border border-stone-200">
                <h3 className="font-semibold text-stone-900 mb-2">Jersey City’s Newark Avenue and weekend crowds</h3>
                <p className="text-stone-700">Newark Avenue in Jersey City concentrates bridal and tailoring shops that book quickly for weekend appointments. When relatives are split between Edison and Jersey City, driving between corridors costs a Saturday and coordination relies on photos and group chats. One measurement and approval record keeps those decisions organized instead of scattered across messages.</p>
              </div>
              <div className="bg-stone-50 p-6 rounded-lg border border-stone-200">
                <h3 className="font-semibold text-stone-900 mb-2">Alteration buffers with New Jersey tailors</h3>
                <p className="text-stone-700">Bridal blouse take-ins, lehenga hemming, and sherwani adjustments are typically done locally in New Jersey after delivery. Shops along Oak Tree Road, India Square, and Newark Avenue are busiest April–June and October–November — peak wedding months for New Jersey families. CeremonyVerse builds a 14–21 day alteration buffer into the delivery plan and documents who owns fit after carrier handoff.</p>
              </div>
              <div className="bg-stone-50 p-6 rounded-lg border border-stone-200">
                <h3 className="font-semibold text-stone-900 mb-2">How local New Jersey markups compare to a documented India estimate</h3>
                <p className="text-stone-700">New Jersey boutiques factor in showroom rent in high-cost corridors, imported inventory, and in-store tailoring overhead. India sourcing shifts that cost structure to vendor price plus CeremonyVerse’s flat service tier ($150 Groom Outfit Sourcing, $200 Bridal Lehenga Sourcing, $799 Guided Family Sourcing, or $2,499 Full Bridal Concierge), plus shipment, insurance, customs duties, taxes, brokerage, and local alterations. Both paths vary by item and season, and neither is uniformly cheaper. The comparison is presented as line items with written terms, not a guaranteed saving.</p>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-stone-900 mt-8 mb-4">How We Help New Jersey Families</h3>
            <ul className="list-disc pl-6 space-y-2 mb-8">
              <li>Scheduled around Eastern Time so Edison and Jersey City households can join the same eligible live review</li>
              <li>Shared style, color, measurement, and approval records across all households</li>
              <li>Order timelines organized across wedding ceremonies with dated approvals</li>
              <li>Available in-scope pre-shipping review and tracked-delivery coordination to each New Jersey address</li>
            </ul>
            
            <h3 className="text-2xl font-bold text-stone-900 mt-12 mb-6">What the process documents</h3>
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-stone-50 p-6 rounded-lg border border-stone-200">
                <p className="font-semibold text-stone-900 mb-2">Before purchase</p>
                <p className="text-stone-700">Selected tier, product specifications, vendor price, shipping estimate, customs estimate, and written approval — with Oak Tree Road or India Square quotes shown side-by-side when you have them.</p>
              </div>
              <div className="bg-stone-50 p-6 rounded-lg border border-stone-200">
                <p className="font-semibold text-stone-900 mb-2">Before shipment</p>
                <p className="text-stone-700">Available pre-shipping review, carrier terms, declared value, tracking plan, alteration buffer, and any contracted remedy or allowance.</p>
              </div>
            </div>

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
              <h3 className="text-xl font-bold text-stone-900 mb-4">Frequently Asked Questions for New Jersey Families</h3>
              <div className="space-y-4">
                {njFaqs.map((faq) => (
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

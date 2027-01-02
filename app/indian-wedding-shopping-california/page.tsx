import Link from "next/link";
import { NorthAmericaCoverage } from "@/components/north-america-coverage";
import {
  buildMetadata,
  buildServiceSchema,
  buildBreadcrumb,
  buildFaqSchema,
  JsonLd,
} from "@/lib/seo";

export const metadata = buildMetadata({
  path: "/indian-wedding-shopping-california/",
  title: "Indian Wedding Shopping from India — California",
  description:
    "Bay Area and Los Angeles families can research bridal and family wedding outfits from India with eligible live review, written approvals, and delivery coordination.",
  keywords:
    "Indian wedding shopping California, bridal lehenga Bay Area, Indian wedding outfits Los Angeles, Indian bridal wear California, wedding shopping from India California",
  authorName: "Mini",
});

const serviceSchema = buildServiceSchema({
  name: "California Indian Wedding Sourcing Service",
  description:
    "Indian wedding outfit sourcing for California families, including the Bay Area, Los Angeles, San Diego, Sacramento, and Fresno, with remote shopping and U.S. delivery coordination.",
  url: "/indian-wedding-shopping-california/",
  category: "Indian Wedding Shopping — California",
  areaServed: "California, United States",
  offers: [
    {
      name: "Groom Outfit Sourcing",
      price: 150,
      description: "One groom outfit — outfit cost, stitching, and shipping are client responsibility.",
    },
    {
      name: "Bridal Lehenga Sourcing",
      price: 200,
      description: "One bridal lehenga with free jewelry recommendations — lehenga cost, stitching, and shipping are client responsibility.",
    },
    {
      name: "Guided Family Sourcing",
      price: 799,
      description: "Live shopping and order coordination for bride, groom, parents, and two siblings.",
    },
    {
      name: "Full Bridal Concierge",
      price: 2499,
      description: "End-to-end sourcing coordination for bride, groom, bridal party, and family for three events.",
    },
  ],
});

const breadcrumbSchema = buildBreadcrumb([
  { name: "Indian Wedding Shopping California", url: "/indian-wedding-shopping-california/" },
]);

const californiaFaqs = [
  {
    question: "How much does a bridal lehenga from India cost with shipping to California?",
    answer:
      "Cost depends on the selected fabric, handwork, customization, vendor, shipment, and any assessed duty. CeremonyVerse itemizes the product, service tier, shipping, and customs estimate so you can compare the landed quote with California options.",
  },
  {
    question: "Can you coordinate shipping and customs documents for California delivery?",
    answer:
      "Yes. CeremonyVerse coordinates shipment documents and tracking for delivery to California. The carrier and U.S. Customs control final clearance timing and any duty assessment.",
  },
  {
    question: "How are measurements handled when shopping remotely?",
    answer:
      "CeremonyVerse provides measurement instructions and coordinates review for eligible made-to-measure orders. Final fit can still require local alterations, so any applicable fit support is defined in the written service terms.",
  },
];

const faqSchema = buildFaqSchema(californiaFaqs);

export default function IndianWeddingShoppingCaliforniaPage() {
  return (
    <main style={{ background: "#f8f6f2", minHeight: "100vh" }}>
      <JsonLd id="schema-service" data={serviceSchema} />
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />
      <JsonLd id="schema-faq" data={faqSchema} />

      {/* Hero */}
      <section style={{ padding: "80px 24px 48px", textAlign: "center", maxWidth: "800px", margin: "0 auto" }}>
        <p style={{ fontSize: "17px", letterSpacing: "0.22em", textTransform: "uppercase", color: "#7a6841", marginBottom: "14px", fontWeight: 500 }}>
          California Families · Bay Area &amp; Los Angeles
        </p>
        <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(2.2rem, 5vw, 3.4rem)", fontWeight: 600, color: "#1f1f1f", lineHeight: 1.12, marginBottom: "22px" }}>
          Indian Wedding Shopping from India for California Families
        </h1>
        <p style={{ fontSize: "17px", lineHeight: 1.7, color: "#4d403a", marginBottom: "32px", maxWidth: "580px", margin: "0 auto 32px" }}>
          Coordinate bridal, groom, wedding-party, and family outfits from India through one documented process, with live review when available, custom-order support, and delivery coordination across California.
        </p>
        <Link href="/contact/?service=india&from=sourcing-page" style={{ display: "inline-flex", alignItems: "center", background: "#7a6841", color: "#fff", padding: "13px 30px", borderRadius: "999px", fontSize: "17px", fontWeight: 600, textDecoration: "none" }}>
          Request a Free 30-Minute Consultation
        </Link>
      </section>

      <NorthAmericaCoverage guideName="California" />

      {/* Pain Points — California-specific (EEAT_PLAYBOOK Section 5) */}
      <section style={{ padding: "48px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.8rem", fontWeight: 600, color: "#1f1f1f", textAlign: "center", marginBottom: "12px" }}>
            Why California families need a different shopping plan than the template
          </h2>
          <p style={{ fontSize: "15px", lineHeight: 1.6, color: "#6b5d53", textAlign: "center", maxWidth: "680px", margin: "0 auto 32px" }}>
            California&apos;s Indian wedding corridor is not one neighborhood. SoCal families browse Pioneer Boulevard in Artesia (Little India); NorCal families cluster around Fremont and the broader Bay Area shopping corridors. Both corridors get busy on weekends, and coordinating a 10–14 person wardrobe across two households is where a single documented process helps.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
            <div style={{ background: "#f9f6f3", borderRadius: "14px", padding: "24px", border: "1px solid #e6dfd5" }}>
              <h3 style={{ fontWeight: 600, fontSize: "17px", color: "#1f1f1f", marginBottom: "8px" }}>Artesia&apos;s Little India vs. remote India sourcing</h3>
              <p style={{ fontSize: "17px", lineHeight: 1.6, color: "#4d403a" }}>
                In Southern California, many families visit showrooms along Pioneer Boulevard in Artesia — often called Little India — to see bridal lehengas, sarees, and sherwanis in person. For a multi-day Gujarati or Hindu wedding with custom sizes, colors, and ceremony sets for bride, groom, parents, and siblings, one local showroom may not carry the full range. CeremonyVerse lets you compare a written Artesia quote next to an itemized India option (product + service tier + shipping + customs estimate) without assuming either path is automatically better. No store addresses are listed here because inventory and availability change frequently; the comparison is built on written specifications, not a guarantee of savings.
              </p>
            </div>
            <div style={{ background: "#f9f6f3", borderRadius: "14px", padding: "24px", border: "1px solid #e6dfd5" }}>
              <h3 style={{ fontWeight: 600, fontSize: "17px", color: "#1f1f1f", marginBottom: "8px" }}>Bay Area &amp; Fremont corridors and weekend crowds</h3>
              <p style={{ fontSize: "17px", lineHeight: 1.6, color: "#4d403a" }}>
                In Northern California, South Asian bridal and menswear is concentrated around Fremont and the broader Bay Area corridors. Weekend appointments book quickly, parking and traffic around high-demand weekends add a day of driving between San Jose, Fremont, and Sunnyvale, and coordinating across a Bay Area household and a Los Angeles household happens over photos and group chats. One measurement and approval record keeps those decisions organized instead of scattered across messages.
              </p>
            </div>
            <div style={{ background: "#f9f6f3", borderRadius: "14px", padding: "24px", border: "1px solid #e6dfd5" }}>
              <h3 style={{ fontWeight: 600, fontSize: "17px", color: "#1f1f1f", marginBottom: "8px" }}>Alteration buffers with California tailors</h3>
              <p style={{ fontSize: "17px", lineHeight: 1.6, color: "#4d403a" }}>
                Bridal blouse take-ins, lehenga hemming, and sherwani sleeve and kurta-length adjustments are typically done locally in California after delivery. Shops that handle Indian garment alterations along the Artesia and Fremont corridors are busiest April–June and October–November — peak wedding months for California families. CeremonyVerse builds a written alteration buffer into your delivery plan (often 14–21 days before the first event) and documents who owns fit after carrier handoff, so you are not relying on a last-week appointment that may not exist.
              </p>
            </div>
            <div style={{ background: "#f9f6f3", borderRadius: "14px", padding: "24px", border: "1px solid #e6dfd5" }}>
              <h3 style={{ fontWeight: 600, fontSize: "17px", color: "#1f1f1f", marginBottom: "8px" }}>How local California markups compare to a documented India estimate</h3>
              <p style={{ fontSize: "17px", lineHeight: 1.6, color: "#4d403a" }}>
                California boutiques factor in showroom rent in high-cost corridors, imported inventory carrying costs, and in-store tailoring overhead. India sourcing shifts that cost structure to vendor price plus CeremonyVerse&apos;s flat service tier ($150 Groom Outfit Sourcing, $200 Bridal Lehenga Sourcing, $799 Guided Family Sourcing, or $2,499 Full Bridal Concierge), plus shipment, insurance, customs duties, taxes, brokerage, and local alterations. Both paths vary by item and season, and neither is uniformly cheaper. CeremonyVerse organizes a line-item comparison with written lead times, available review checkpoints, and remedy terms — not a savings guarantee — so your family can decide on documented scope and timing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What CeremonyVerse Does — California-tailored */}
      <section style={{ padding: "48px 24px" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.8rem", fontWeight: 600, color: "#1f1f1f", textAlign: "center", marginBottom: "24px" }}>
            How CeremonyVerse serves California families
          </h2>
          <div style={{ fontSize: "17px", lineHeight: 1.8, color: "#4d403a" }}>
            <p style={{ marginBottom: "16px" }}>
              CeremonyVerse is a US-based Indian wedding shopping concierge. Our strongest stated working relationships are in Surat and Delhi; other vendors are considered when the requested item, capacity, documentation, and terms can be responsibly reviewed. We do not list specific California store addresses, because a single address can mislead when inventory, tailors, and delivery windows change month to month.
            </p>
            <p style={{ marginBottom: "16px" }}>
              For California families the process is remote and scheduled around Pacific Time so a household in Los Angeles and another in the Bay Area can join the same eligible live shopping session without taking a weekday off. If you have already collected written quotes along Pioneer Boulevard in Artesia or the Fremont corridors, we organize those quotes side-by-side with a documented India option — each with written specifications, price components, stated lead time, customization terms, and available remedy terms — so the trade-offs are visible before payment.
            </p>
            <p style={{ marginBottom: "16px" }}>
              When relatives are split — for example, bride&apos;s family in San Jose and groom&apos;s in Artesia or San Diego — one coordinator maintains dated measurement and approval records, coordinates available pre-shipping photo or video review when the vendor and item allow it, and hands off tracked shipment to each California delivery address. Carrier, declared value, insurance options, and alteration buffer are documented separately from the garment cost. California weddings span many traditions and venues; we begin with your family&apos;s approved ceremony and clothing requirements rather than assuming one set of rules applies to every community.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section style={{ padding: "48px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.8rem", fontWeight: 600, color: "#1f1f1f", textAlign: "center", marginBottom: "32px" }}>
            Pricing
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" }}>
            {[
              { tier: "Free 30-Minute Consultation", price: "Free", desc: "Tell us about your wedding, your outfit needs, and your budget. We'll share how we can help — no obligation." },
              { tier: "Groom Outfit Sourcing", price: "$150", desc: "One groom outfit — outfit cost, stitching, and shipping are client responsibility. Live video shopping, measurements, and approvals included." },
              { tier: "Bridal Lehenga Sourcing", price: "$200", desc: "One bridal lehenga with free jewelry recommendations — lehenga cost, stitching, and shipping are client responsibility." },
              { tier: "Guided Family Sourcing", price: "$799", desc: "Live shopping and order coordination for bride, groom, parents, and two siblings." },
              { tier: "Full Bridal Concierge", price: "$2,499", desc: "One organized sourcing process for bride, groom, bridal party, and family for three events." }
            ].map((item) => (
              <div key={item.tier} style={{ background: "#f9f6f3", borderRadius: "14px", padding: "24px", border: "1px solid #e6dfd5", textAlign: "center" }}>
                <h3 style={{ fontWeight: 600, fontSize: "17px", color: "#1f1f1f", marginBottom: "4px" }}>{item.tier}</h3>
                <p style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.6rem", fontWeight: 600, color: "#7a6841", marginBottom: "10px" }}>{item.price}</p>
                <p style={{ fontSize: "17px", lineHeight: 1.6, color: "#4d403a" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section style={{ padding: "48px 24px", background: "#f8f6f2" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.8rem", fontWeight: 600, color: "#1f1f1f", textAlign: "center", marginBottom: "32px" }}>
            Frequently Asked Questions for California Families
          </h2>
          <div>
            {californiaFaqs.map((faq) => (
              <div key={faq.question} style={{ marginBottom: "24px", paddingBottom: "24px", borderBottom: "1px solid #e6dfd5" }}>
                <h3 style={{ fontWeight: 600, fontSize: "16px", color: "#1f1f1f", marginBottom: "8px" }}>{faq.question}</h3>
                <p style={{ fontSize: "17px", lineHeight: 1.6, color: "#4d403a" }}>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "48px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.8rem", fontWeight: 600, color: "#1f1f1f", marginBottom: "16px" }}>
            Ready to start your wedding shopping?
          </h2>
          <p style={{ fontSize: "17px", lineHeight: 1.7, color: "#4d403a", marginBottom: "24px" }}>
            Book a free 30-minute consultation or message us on WhatsApp at +1 (215) 341-9990. We&apos;ll explain the available service tiers, costs, timeline, and responsibilities before you decide.
          </p>
          <a href="https://wa.me/12153419990?text=Hi%2C%20I%27m%20interested%20in%20CeremonyVerse%20services." target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", background: "#7a6841", color: "#fff", padding: "13px 30px", borderRadius: "999px", fontSize: "17px", fontWeight: 600, textDecoration: "none" }}>
            WhatsApp Us Now
          </a>
          <div style={{ marginTop: "24px", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "16px" }}>
            <Link href="/buy-indian-wedding-outfits-from-india/" style={{ color: "#7a6841", textDecoration: "underline" }}>Explore India shopping</Link>
            <Link href="/blog/how-to-buy-bridal-lehenga-from-india-usa/" style={{ color: "#7a6841", textDecoration: "underline" }}>Bridal lehenga buying guide</Link>
            <Link href="/how-it-works/" style={{ color: "#7a6841", textDecoration: "underline" }}>See how it works</Link>
          </div>
        </div>
      </section>
    </main>
  )
}

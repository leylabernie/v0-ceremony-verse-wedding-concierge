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
  path: "/indian-wedding-shopping-texas/",
  title: "Indian Wedding Shopping from India — Texas",
  description:
    "Texas families in Houston and DFW can research bridal and family wedding outfits from India with eligible live review, written approvals, and delivery coordination.",
  keywords:
    "Indian wedding shopping Texas, bridal lehenga Houston, Indian wedding outfits Dallas, Indian bridal wear Texas, wedding shopping from India Texas",
  authorName: "Mini",
});

const serviceSchema = buildServiceSchema({
  name: "Texas Indian Wedding Sourcing Service",
  description:
    "Indian wedding outfit sourcing for Texas families, including Houston, Dallas–Fort Worth, Austin, and San Antonio, with remote shopping and U.S. delivery coordination.",
  url: "/indian-wedding-shopping-texas/",
  category: "Indian Wedding Shopping — Texas",
  areaServed: "Texas, United States",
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
  { name: "Indian Wedding Shopping Texas", url: "/indian-wedding-shopping-texas/" },
]);

const texasFaqs = [
  {
    question: "Can we compare Hillcroft or Richardson showroom quotes with an India option in writing?",
    answer:
      "Yes. If you have collected written quotes along Hillcroft Avenue in Houston or the Richardson/Plano corridor in DFW, CeremonyVerse organizes those quotes side-by-side with a documented India option — each with written specifications, price components, lead time, customization terms, and available remedy terms. No savings percentage is promised.",
  },
  {
    question: "How do you handle a family split between Houston and Dallas–Fort Worth?",
    answer:
      "When relatives are spread between Houston, Dallas–Fort Worth, Austin, and San Antonio, one coordinator maintains dated measurement and approval records, coordinates eligible pre-shipping review when the vendor and item allow it, and hands off tracked shipment to each Texas delivery address. Carrier and customs dates remain estimates.",
  },
  {
    question: "Do you coordinate delivery outside Houston and Dallas–Fort Worth?",
    answer:
      "Yes. The shopping and approval process is remote, so CeremonyVerse can coordinate tracked delivery to Austin, San Antonio, and other Texas addresses covered by the selected carrier.",
  },
  {
    question: "What can I review before an outfit ships to Texas?",
    answer:
      "Available pre-shipping review depends on the vendor and item. When included, CeremonyVerse coordinates photos or video against the approved references and documents any issue that can be identified before carrier handoff.",
  },
];

const faqSchema = buildFaqSchema(texasFaqs);

export default function IndianWeddingShoppingTexasPage() {
  return (
    <main style={{ background: "#f8f6f2", minHeight: "100vh" }}>
      <JsonLd id="schema-service" data={serviceSchema} />
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />
      <JsonLd id="schema-faq" data={faqSchema} />

      {/* Hero */}
      <section style={{ padding: "80px 24px 48px", textAlign: "center", maxWidth: "800px", margin: "0 auto" }}>
        <p style={{ fontSize: "17px", letterSpacing: "0.22em", textTransform: "uppercase", color: "#7a6841", marginBottom: "14px", fontWeight: 500 }}>
          Texas Families · Houston &amp; Dallas–Fort Worth
        </p>
        <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(2.2rem, 5vw, 3.4rem)", fontWeight: 600, color: "#1f1f1f", lineHeight: 1.12, marginBottom: "22px" }}>
          Indian Wedding Shopping from India for Texas Families
        </h1>
        <p style={{ fontSize: "17px", lineHeight: 1.7, color: "#4d403a", marginBottom: "32px", maxWidth: "580px", margin: "0 auto 32px" }}>
          Coordinate bridal, groom, wedding-party, and family outfits from India through one documented process, with live review when available, custom-order support, and delivery coordination across Texas.
        </p>
        <Link href="/contact/?service=india&from=sourcing-page" style={{ display: "inline-flex", alignItems: "center", background: "#7a6841", color: "#fff", padding: "13px 30px", borderRadius: "999px", fontSize: "17px", fontWeight: 600, textDecoration: "none" }}>
          Request a Free 30-Minute Consultation
        </Link>
      </section>

      <NorthAmericaCoverage guideName="Texas" />

      {/* Pain Points — Texas-specific corridors */}
      <section style={{ padding: "48px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.8rem", fontWeight: 600, color: "#1f1f1f", textAlign: "center", marginBottom: "12px" }}>
            Why Texas families need a different shopping plan than the template
          </h2>
          <p style={{ fontSize: "15px", lineHeight: 1.6, color: "#6b5d53", textAlign: "center", maxWidth: "680px", margin: "0 auto 32px" }}>
            Texas Indian bridal shopping is not one neighborhood. Houston families browse Hillcroft Avenue; DFW families cluster around Richardson, Plano, and Irving corridors. Both get busy on weekends, and coordinating a multi-event wardrobe across Houston and Dallas households is where a single documented process helps.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
            <div style={{ background: "#f9f6f3", borderRadius: "14px", padding: "24px", border: "1px solid #e6dfd5" }}>
              <h3 style={{ fontWeight: 600, fontSize: "17px", color: "#1f1f1f", marginBottom: "8px" }}>Hillcroft Avenue in Houston vs. remote India sourcing</h3>
              <p style={{ fontSize: "17px", lineHeight: 1.6, color: "#4d403a" }}>
                Houston’s Hillcroft corridor concentrates South Asian bridal showrooms where families can see lehengas, sarees, and sherwanis in person. For a multi-day wedding with custom sizes, color stories, and ceremony sets for bride, groom, parents, and siblings, one Hillcroft showroom may not carry the full range. CeremonyVerse lets you compare a written Hillcroft quote next to an itemized India option (product + service tier + shipping + customs estimate) without assuming either path is automatically better. No store addresses are listed because inventory and availability change frequently.
              </p>
            </div>
            <div style={{ background: "#f9f6f3", borderRadius: "14px", padding: "24px", border: "1px solid #e6dfd5" }}>
              <h3 style={{ fontWeight: 600, fontSize: "17px", color: "#1f1f1f", marginBottom: "8px" }}>Richardson and DFW corridors and weekend crowds</h3>
              <p style={{ fontSize: "17px", lineHeight: 1.6, color: "#4d403a" }}>
                In Dallas–Fort Worth, many families shop the Richardson and Plano corridors and nearby Irving for South Asian bridal and menswear. Weekend appointments book quickly, and driving between Houston and DFW for fittings costs a day. When one household is in Houston and another in Plano or Austin, decisions happen over photos and group chats. One measurement and approval record keeps those decisions organized instead of scattered.
              </p>
            </div>
            <div style={{ background: "#f9f6f3", borderRadius: "14px", padding: "24px", border: "1px solid #e6dfd5" }}>
              <h3 style={{ fontWeight: 600, fontSize: "17px", color: "#1f1f1f", marginBottom: "8px" }}>Alteration buffers with Texas tailors</h3>
              <p style={{ fontSize: "17px", lineHeight: 1.6, color: "#4d403a" }}>
                Bridal blouse take-ins, lehenga hemming, and sherwani adjustments are typically finished locally in Texas after delivery. Shops that handle Indian garment alterations along the Hillcroft and Richardson corridors are busiest April–June and October–November — peak wedding months for Texas families. CeremonyVerse builds a written alteration buffer into your delivery plan (often 14–21 days before the first event) and documents who owns fit after carrier handoff, so you are not relying on a last-week appointment.
              </p>
            </div>
            <div style={{ background: "#f9f6f3", borderRadius: "14px", padding: "24px", border: "1px solid #e6dfd5" }}>
              <h3 style={{ fontWeight: 600, fontSize: "17px", color: "#1f1f1f", marginBottom: "8px" }}>How local Texas markups compare to a documented India estimate</h3>
              <p style={{ fontSize: "17px", lineHeight: 1.6, color: "#4d403a" }}>
                Texas boutiques factor in showroom overhead, imported inventory carrying costs, and in-store tailoring. India sourcing shifts that cost structure to vendor price plus CeremonyVerse’s flat service tier ($150 Groom Outfit Sourcing, $200 Bridal Lehenga Sourcing, $799 Guided Family Sourcing, or $2,499 Full Bridal Concierge), plus shipment, insurance, customs duties, taxes, brokerage, and local alterations. Both paths vary by item and season, and neither is uniformly cheaper. CeremonyVerse organizes a line-item comparison with written lead times, available review checkpoints, and remedy terms — not a savings guarantee — so your family can decide on documented scope and timing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What CeremonyVerse Does */}
      <section style={{ padding: "48px 24px" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.8rem", fontWeight: 600, color: "#1f1f1f", textAlign: "center", marginBottom: "24px" }}>
            How CeremonyVerse serves Texas families
          </h2>
          <div style={{ fontSize: "17px", lineHeight: 1.8, color: "#4d403a" }}>
            <p style={{ marginBottom: "16px" }}>
              CeremonyVerse is a US-based Indian wedding shopping concierge. Our strongest stated working relationships are in Surat and Delhi; other vendors are considered when the requested item, capacity, documentation, and terms can be responsibly reviewed. We do not list specific Texas store addresses, because a single address can mislead when inventory, tailors, and delivery windows change month to month.
            </p>
            <p style={{ marginBottom: "16px" }}>
              Share your wedding vision, ceremony schedule, and budget. If you have already collected written quotes along Hillcroft Avenue in Houston or the Richardson corridor in DFW, we organize those quotes side-by-side with a documented India option — each with written specifications, price components, stated lead time, customization terms, and available remedy terms — so the trade-offs are visible before payment.
            </p>
            <p style={{ marginBottom: "16px" }}>
              When relatives are split — for example, bride’s family in Houston and groom’s in Plano — one coordinator maintains dated measurement and approval records, coordinates eligible live or recorded item review when the vendor and item allow it, and hands off tracked shipment to each Texas delivery address. Carrier, declared value, insurance options, and alteration buffer are documented separately from the garment cost. Texas weddings span many traditions and venues; we begin with your family’s approved ceremony and clothing requirements rather than assuming one set of rules applies to every community.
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
            Frequently Asked Questions for Texas Families
          </h2>
          <div>
            {texasFaqs.map((faq) => (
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

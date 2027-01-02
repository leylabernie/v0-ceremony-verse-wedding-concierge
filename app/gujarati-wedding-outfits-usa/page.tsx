import Link from "next/link";
import { SeoNav } from "@/components/seo-nav"
import { buildMetadata, buildServiceSchema, buildBreadcrumb, JsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  path: "/gujarati-wedding-outfits-usa/",
  title: "Gujarati Wedding Outfits \u2014 Sourced from India, Delivered to USA",
  description: "Gujarati wedding outfits for Garba, Mehndi, Pithi, Mameru, wedding ceremony, and reception \u2014 chaniya choli, lehenga, sherwani, and sarees with US delivery."
});

const serviceSchema = buildServiceSchema({
  name: "Gujarati Wedding Outfit Sourcing",
  description: "Gujarati wedding outfits sourced from India \u2014 chaniya choli for Garba, traditional Mameru outfits, ceremony lehengas and sherwanis, with US delivery.",
  url: "/gujarati-wedding-outfits-usa/",
});

const breadcrumbSchema = buildBreadcrumb([
  { name: "Gujarati Wedding Outfits", url: "/gujarati-wedding-outfits-usa/" },
]);

export default function GujaratiWeddingOutfitsPage() {
  return (
    <main style={{ background: "#f8f6f2", minHeight: "100vh" }}>
      <JsonLd id="schema-service" data={serviceSchema} />
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />
    
      <SeoNav />

      {/* Hero */}
      <section style={{ padding: "80px 24px 48px", textAlign: "center", maxWidth: "800px", margin: "0 auto" }}>
        <p style={{ fontSize: "17px", letterSpacing: "0.22em", textTransform: "uppercase", color: "#7a6841", marginBottom: "14px", fontWeight: 500 }}>
          Gujarati Wedding Outfit Planning
        </p>
        <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(2.2rem, 5vw, 3.4rem)", fontWeight: 600, color: "#1f1f1f", lineHeight: 1.12, marginBottom: "22px" }}>
          Gujarati Wedding Outfits for Every Event — Sourced in India, Coordinated Across the USA
        </h1>
        <p style={{ fontSize: "17px", lineHeight: 1.7, color: "#4d403a", marginBottom: "32px", maxWidth: "580px", margin: "0 auto 32px" }}>
          Organize chaniya cholis, bridal lehengas, sherwanis, sarees, and coordinated family outfits around the ceremonies and requirements your Gujarati family approves. The process documents each item, measurement, cost, and decision without treating one family&apos;s traditions as universal.
        </p>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" }}>
          <Link href="/contact/?service=india&from=sourcing-page" style={{ display: "inline-flex", alignItems: "center", background: "#7a6841", color: "#fff", padding: "13px 30px", borderRadius: "999px", fontSize: "17px", fontWeight: 600, textDecoration: "none" }}>
            Get My Free Gujarati Outfit Plan
          </Link>
          <a href="https://wa.me/12153419990?text=Hi%2C%20I%27m%20interested%20in%20CeremonyVerse%20services." target="_blank" rel="noopener noreferrer" style={{ fontSize: "17px", color: "#4d403a", textDecoration: "none" }}>
            WhatsApp: +1 (215) 341-9990
          </a>
        </div>
      </section>

      {/* Ceremony Outfits */}
      <section style={{ padding: "48px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.8rem", fontWeight: 600, color: "#1f1f1f", textAlign: "center", marginBottom: "32px" }}>
            Outfits for every Gujarati ceremony
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
            {[
              { title: "Garba Night — Chaniya Choli", desc: "Document the family's preferred colors, mirror work, fabric weight, flare, and movement requirements before reviewing available options." },
              { title: "Mehndi Ceremony", desc: "Use the family's approved color palette, comfort needs, and wedding-party plan to build a clear item brief." },
              { title: "Haldi / Pithi Ceremony", desc: "Identify the preferred colors, fabrics, reuse expectations, quantities, and budget for the selected ceremony plan." },
              { title: "Mameru Ceremony", desc: "Your family defines the tradition and gift requirements. CeremonyVerse can translate the approved saree, lehenga, or trousseau request into a sourcing brief." },
              { title: "Wedding Ceremony — Bridal Look", desc: "Record the approved silhouette, colors, fabric, handwork, ceremony requirements, budget, and alteration buffer before purchase." },
              { title: "Reception & Family Outfits", desc: "Coordinate written style references, measurements, approvals, and order records for reception and family looks within the selected scope." },
            ].map((item) => (
              <div key={item.title} style={{ background: "#f9f6f3", borderRadius: "14px", padding: "24px", border: "1px solid #e6dfd5" }}>
                <h3 style={{ fontWeight: 600, fontSize: "17px", color: "#1f1f1f", marginBottom: "8px" }}>{item.title}</h3>
                <p style={{ fontSize: "17px", lineHeight: 1.6, color: "#4d403a" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section style={{ padding: "48px 24px" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.8rem", fontWeight: 600, color: "#1f1f1f", textAlign: "center", marginBottom: "24px" }}>
            A family-led Gujarati outfit process
          </h2>
          <div style={{ fontSize: "17px", lineHeight: 1.8, color: "#4d403a" }}>
            <p style={{ marginBottom: "16px" }}>
              CeremonyVerse is designed to organize multi-event outfit decisions without presenting family celebrations as professional client case studies. You provide the approved ceremony plan, clothing requirements, quantities, and priorities.
            </p>
            <p style={{ marginBottom: "16px" }}>
              We turn those decisions into one sourcing record covering item references, measurements, budget, vendor options, written approvals, shipping estimates, and alteration time. Your family and officiants remain the authority on traditions.
            </p>
            <p style={{ marginBottom: "16px" }}>
              Our strongest stated working relationships are in Surat and Delhi. Other locations or vendors are considered only when the requested product, documentation, capacity, and terms can be responsibly reviewed. Customization and delivery are confirmed for the selected item rather than promised universally.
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
              { tier: "Free 30-Minute Consultation", price: "Free", desc: "Tell us about your Gujarati wedding, the ceremonies planned, and your outfit vision. We'll share how we can help — no obligation." },
              { tier: "Groom Outfit Sourcing", price: "$150", desc: "One groom outfit — outfit cost, stitching, and shipping are client responsibility. Live video shopping, measurements, and approvals included." },
              { tier: "Bridal Lehenga Sourcing", price: "$200", desc: "One bridal lehenga with free jewelry recommendations — lehenga cost, stitching, and shipping are client responsibility." },
              { tier: "Guided Family Sourcing", price: "$799", desc: "Live shopping and order coordination for bride, groom, parents, and two siblings." },
              { tier: "Full Bridal Concierge", price: "$2,499", desc: "One organized sourcing process for bride, groom, bridal party, and family for three events." },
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

      {/* Mexico planning resource */}
      <section style={{ padding: "32px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", border: "1px solid #e6dfd5", borderRadius: "14px", padding: "24px", background: "#f9f6f3", textAlign: "center" }}>
          <p style={{ fontSize: "14px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#7a6841", fontWeight: 600, marginBottom: "12px" }}>
            Planning a destination celebration in Mexico?
          </p>
          <p style={{ fontSize: "17px", lineHeight: 1.7, color: "#4d403a", margin: 0 }}>
            For family-side ceremony decisions, resort questions, guest considerations, and provider handoffs, review the{" "}
            <Link href="/gujarati-destination-wedding-mexico/" style={{ color: "#7a6841", fontWeight: 600, textDecoration: "underline" }}>
              Gujarati wedding in Mexico planning guide
            </Link>.
          </p>
        </div>
      </section>

      {/* Related ceremonies */}
      <section style={{ padding: "32px 24px 8px", background: "#fff" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: "14px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#7a6841", fontWeight: 600, marginBottom: "16px" }}>
            Related ceremony &amp; outfit pages
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}>
            <Link href="/mehndi-outfits-usa/" style={{ background: "#f9f6f3", border: "1px solid #e6dfd5", borderRadius: "999px", padding: "8px 16px", fontSize: "14px", color: "#4d403a", textDecoration: "none" }}>Mehndi Outfits</Link>
            <Link href="/sangeet-outfits-usa/" style={{ background: "#f9f6f3", border: "1px solid #e6dfd5", borderRadius: "999px", padding: "8px 16px", fontSize: "14px", color: "#4d403a", textDecoration: "none" }}>Sangeet Outfits</Link>
            <Link href="/haldi-outfits-usa/" style={{ background: "#f9f6f3", border: "1px solid #e6dfd5", borderRadius: "999px", padding: "8px 16px", fontSize: "14px", color: "#4d403a", textDecoration: "none" }}>Haldi Outfits</Link>
            <Link href="/blog/how-to-buy-bridal-lehenga-from-india-usa/" style={{ background: "#f9f6f3", border: "1px solid #e6dfd5", borderRadius: "999px", padding: "8px 16px", fontSize: "14px", color: "#4d403a", textDecoration: "none" }}>Bridal Lehengas</Link>
            <Link href="/blog/how-to-buy-sherwani-from-india-usa/" style={{ background: "#f9f6f3", border: "1px solid #e6dfd5", borderRadius: "999px", padding: "8px 16px", fontSize: "14px", color: "#4d403a", textDecoration: "none" }}>Groom Sherwanis</Link>
            <Link href="/kanchipuram-silk-sarees-usa/" style={{ background: "#f9f6f3", border: "1px solid #e6dfd5", borderRadius: "999px", padding: "8px 16px", fontSize: "14px", color: "#4d403a", textDecoration: "none" }}>Kanchipuram Sarees</Link>
            <Link href="/bridesmaid-and-family-outfits-from-india/" style={{ background: "#f9f6f3", border: "1px solid #e6dfd5", borderRadius: "999px", padding: "8px 16px", fontSize: "14px", color: "#4d403a", textDecoration: "none" }}>Bridesmaid Outfits</Link>
            <Link href="/reception-outfits-usa/" style={{ background: "#f9f6f3", border: "1px solid #e6dfd5", borderRadius: "999px", padding: "8px 16px", fontSize: "14px", color: "#4d403a", textDecoration: "none" }}>Reception Outfits</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "48px 24px 80px", textAlign: "center", background: "#1f1f1f" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.9rem", fontWeight: 600, color: "#f8f6f2", marginBottom: "14px" }}>
            Every ceremony, every outfit
          </h2>
          <p style={{ fontSize: "17px", lineHeight: 1.7, color: "#e8dfd2", marginBottom: "28px" }}>
            Discuss Garba, Mameru, wedding-ceremony, reception, and family outfit requirements in one documented consultation. Vendor, item, customization, shipping, and customs terms are confirmed before purchase.
          </p>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" }}>
            <Link href="/contact/?service=india&from=sourcing-page" style={{ display: "inline-flex", alignItems: "center", background: "#7a6841", color: "#fff", padding: "13px 30px", borderRadius: "999px", fontSize: "17px", fontWeight: 600, textDecoration: "none" }}>
              Get My Free Gujarati Outfit Plan
            </Link>
            <a href="https://wa.me/12153419990" style={{ fontSize: "17px", color: "#e8dfd2", textDecoration: "none" }}>
              WhatsApp: +1 (215) 341-9990
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

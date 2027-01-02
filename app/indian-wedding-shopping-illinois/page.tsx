import { SeoNav } from "@/components/seo-nav"
import { NorthAmericaCoverage } from "@/components/north-america-coverage"
import Link from "next/link"
import { buildMetadata, buildServiceSchema, buildBreadcrumb, buildFaqSchema, JsonLd } from "@/lib/seo"

// ─── SEO METADATA ───────────────────────────────────────────────────────────
// Targets: "indian wedding shopping illinois", "indian wedding shopping chicago",
// "indian bridal boutiques chicago", "indian wedding outfits chicago",
// "buy lehenga from india chicago", "nri indian wedding shopping illinois"
export const metadata = buildMetadata({
  path: "/indian-wedding-shopping-illinois/",
  title: "Indian Wedding Shopping from India — Illinois",
  description:
    "Chicago and Illinois families can research Indian wedding outfits from India with eligible live review, written approvals, available pre-shipping review, and delivery coordination.",
  keywords: [
    "indian wedding shopping illinois",
    "indian wedding shopping chicago",
    "indian bridal boutiques chicago",
    "indian wedding outfits chicago",
    "buy lehenga from india chicago",
    "nri indian wedding shopping illinois",
    "indian wedding concierge chicago",
    "indian bridal wear illinois",
  ],
  authorName: "Mini",
})

// ─── STRUCTURED DATA ────────────────────────────────────────────────────────
const serviceSchema = buildServiceSchema({
  name: "Illinois Indian Wedding Sourcing Service",
  description:
    "Indian wedding outfit sourcing for families in Illinois — Chicago, Naperville, Schaumburg, Aurora, Evanston, and across the state — with eligible live review, written approvals, and delivery coordination.",
  url: "/indian-wedding-shopping-illinois/",
  category: "Indian Wedding Sourcing for Illinois",
  areaServed: "Illinois, United States",
})

const breadcrumbSchema = buildBreadcrumb([
  { name: "Illinois NRI Families", url: "/indian-wedding-shopping-illinois/" },
])

const faqSchema = buildFaqSchema([
  {
    question: "Can we compare Devon Avenue quotes with an India option in writing?",
    answer:
      "Yes. If you have collected written quotes along Devon Avenue in Chicago, CeremonyVerse organizes those quotes side-by-side with a documented India option — each with written specifications, price components, lead time, customization terms, and available remedy terms. No savings percentage is promised.",
  },
  {
    question: "Do you serve brides in cities outside Chicago, like Naperville, Schaumburg, or Aurora?",
    answer:
      "Families across Illinois can request the same remote sourcing services. Delivery remains subject to the selected vendor, carrier service area, shipment terms, and customs clearance stated in the written quote.",
  },
  {
    question: "How do you ensure the quality of outfits before they ship to Illinois?",
    answer:
      "Eligible sourcing tiers may include current item media, live review, or another documented pre-shipping check when the vendor and item allow it. The written scope identifies the review evidence, carrier terms, insurance options, tracking plan, and any remedy before shipment.",
  },
  {
    question: "Can you coordinate outfits for a multi-day Illinois Indian wedding?",
    answer:
      "Yes. Illinois Indian weddings — particularly in Chicago and Naperville — are often grand multi-day events spanning Mehndi, Haldi, Sangeet, the main ceremony, and reception. We coordinate outfits for the entire wedding party across all ceremonies: bride, groom, bridesmaids, groomsmen, both families, and even ceremonial items. One point of contact managing everything end-to-end.",
  },
  {
    question: "How far ahead should we book Illinois tailors for alterations?",
    answer:
      "Shops that handle Indian garment alterations along Devon Avenue and around Schaumburg and Naperville corridors are busiest April–June and October–November. CeremonyVerse builds a 14–21 day alteration buffer into the delivery plan and documents who owns fit after carrier handoff, so you are not relying on a last-week appointment.",
  },
  {
    question: "How long does shipping from India to Illinois take?",
    answer:
      "Carrier timing depends on origin, destination, service level, shipment details, handoff, customs, and final-mile conditions. The written quote identifies the carrier, current estimate, required documents, customs responsibilities, tracking, and claim process; timing and assessments are not guaranteed.",
  },
])

// ─── PAGE COMPONENT ─────────────────────────────────────────────────────────
export default function IndianWeddingShoppingIllinoisPage() {
  return (
    <main style={{ background: "#f8f6f2", minHeight: "100vh" }}>
      <JsonLd id="schema-service" data={serviceSchema} />
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />
      <JsonLd id="schema-faq" data={faqSchema} />

      <SeoNav />

      {/* ─── HERO ─────────────────────────────────────────────────────────── */}
      <section
        style={{
          padding: "80px 24px 48px",
          textAlign: "center",
          maxWidth: "800px",
          margin: "0 auto",
        }}
      >
        <p
          style={{
            fontSize: "17px",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#7a6841",
            marginBottom: "14px",
            fontWeight: 500,
          }}
        >
          Illinois NRI Families · Chicago · Naperville · Schaumburg
        </p>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
            fontWeight: 600,
            color: "#1f1f1f",
            lineHeight: 1.12,
            marginBottom: "22px",
          }}
        >
          Indian Wedding Shopping from India — Serving Illinois NRI Families
        </h1>
        <p
          style={{
            fontSize: "17px",
            lineHeight: 1.7,
            color: "#4d403a",
            marginBottom: "32px",
            maxWidth: "580px",
            margin: "0 auto 32px",
          }}
        >
          Families in Chicago, Naperville, Schaumburg, Aurora, Evanston, and other Illinois
          communities can use CeremonyVerse to organize a documented India-sourcing process for
          bridal lehengas, sherwanis, and coordinated wedding outfits. Item availability,
          customization, delivery, and remedies are confirmed in writing before purchase.
        </p>
        <a
          href="/contact/?service=india&from=sourcing-page"
          style={{
            display: "inline-flex",
            alignItems: "center",
            background: "#7a6841",
            color: "#fff",
            padding: "13px 30px",
            borderRadius: "999px",
            fontSize: "17px",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Request a Free 30-Minute Consultation
        </a>
      </section>

      <NorthAmericaCoverage guideName="Illinois" />

      {/* ─── PAIN POINTS — Illinois-specific corridors ───────────────────── */}
      <section style={{ padding: "48px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "1.8rem",
              fontWeight: 600,
              color: "#1f1f1f",
              textAlign: "center",
              marginBottom: "12px",
            }}
          >
            Why Illinois families need a different shopping plan than the template
          </h2>
          <p style={{ fontSize: "15px", lineHeight: 1.6, color: "#6b5d53", textAlign: "center", maxWidth: "680px", margin: "0 auto 32px" }}>
            Chicago-area South Asian shopping concentrates along Devon Avenue; suburban families cluster around Schaumburg, Naperville, and Aurora corridors. All get busy on weekends, and coordinating a multi-household wardrobe across the city and suburbs is where a single documented process helps.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "20px",
            }}
          >
            <div style={{ background: "#f9f6f3", borderRadius: "14px", padding: "24px", border: "1px solid #e6dfd5" }}>
              <h3 style={{ fontWeight: 600, fontSize: "17px", color: "#1f1f1f", marginBottom: "8px" }}>Devon Avenue vs. remote India sourcing</h3>
              <p style={{ fontSize: "17px", lineHeight: 1.6, color: "#4d403a" }}>
                Many Illinois families visit showrooms along Devon Avenue in Chicago to see bridal lehengas, sarees, and sherwanis in person. For a multi-day wedding with custom sizes, colors, and ceremony sets for bride, groom, parents, and siblings, one Devon Avenue showroom may not carry the full range. CeremonyVerse lets you compare a written Devon Avenue quote next to an itemized India option (product + service tier + shipping + customs estimate) without assuming either path is automatically better. No store addresses are listed because inventory shifts seasonally.
              </p>
            </div>
            <div style={{ background: "#f9f6f3", borderRadius: "14px", padding: "24px", border: "1px solid #e6dfd5" }}>
              <h3 style={{ fontWeight: 600, fontSize: "17px", color: "#1f1f1f", marginBottom: "8px" }}>Schaumburg, Naperville, and suburb coordination</h3>
              <p style={{ fontSize: "17px", lineHeight: 1.6, color: "#4d403a" }}>
                Suburban families often shop around Schaumburg, Naperville, Aurora, and nearby corridors. Weekend appointments book quickly, and when relatives are split between Chicago, Schaumburg, and Naperville, approvals happen over photos and group chats. One dated measurement and approval record keeps style, color, and fit decisions together instead of scattered across messages.
              </p>
            </div>
            <div style={{ background: "#f9f6f3", borderRadius: "14px", padding: "24px", border: "1px solid #e6dfd5" }}>
              <h3 style={{ fontWeight: 600, fontSize: "17px", color: "#1f1f1f", marginBottom: "8px" }}>Alteration buffers with Illinois tailors</h3>
              <p style={{ fontSize: "17px", lineHeight: 1.6, color: "#4d403a" }}>
                Bridal blouse take-ins, lehenga hemming, and sherwani adjustments are typically finished locally in Illinois after delivery. Shops that handle Indian garment alterations around Devon Avenue and the Schaumburg and Naperville corridors are busiest April–June and October–November. CeremonyVerse builds a 14–21 day alteration buffer into the delivery plan and documents who owns fit after carrier handoff.
              </p>
            </div>
            <div style={{ background: "#f9f6f3", borderRadius: "14px", padding: "24px", border: "1px solid #e6dfd5" }}>
              <h3 style={{ fontWeight: 600, fontSize: "17px", color: "#1f1f1f", marginBottom: "8px" }}>How Illinois markups compare to a documented India estimate</h3>
              <p style={{ fontSize: "17px", lineHeight: 1.6, color: "#4d403a" }}>
                Illinois boutiques factor in showroom overhead along Devon Avenue and suburban carrying costs for imported inventory. India sourcing shifts that cost structure to vendor price plus CeremonyVerse’s flat service tier ($150 Groom Outfit Sourcing, $200 Bridal Lehenga Sourcing, $799 Guided Family Sourcing, or $2,499 Full Bridal Concierge), plus shipment, insurance, customs duties, taxes, brokerage, and local alterations. Both paths vary by item and season, and neither is uniformly cheaper. The comparison is organized as line items with written terms, not a savings guarantee.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── HOW WE SERVE ILLINOIS ────────────────────────────────────────── */}
      <section style={{ padding: "48px 24px" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "1.8rem",
              fontWeight: 600,
              color: "#1f1f1f",
              textAlign: "center",
              marginBottom: "24px",
            }}
          >
            How CeremonyVerse serves Illinois families
          </h2>
          <div style={{ fontSize: "17px", lineHeight: 1.8, color: "#4d403a" }}>
            <p style={{ marginBottom: "16px" }}>
              CeremonyVerse is a US-based Indian wedding shopping concierge. Our strongest stated
              working relationships are in Surat and Delhi; other vendors are considered when the
              requested item, capacity, documentation, and terms can be responsibly reviewed. We do not list specific Illinois store addresses, because a single address can mislead when inventory, tailors, and delivery windows change month to month.
            </p>
            <p style={{ marginBottom: "16px" }}>
              If you have already collected written quotes along Devon Avenue in Chicago or around Schaumburg and Naperville, we organize those quotes side-by-side with a documented India option — each with written specifications, price components, stated lead time, customization terms, and available remedy terms — so the trade-offs are visible before payment.
            </p>
            <p style={{ marginBottom: "16px" }}>
              When relatives are split — for example, bride’s family in Chicago and groom’s in Naperville — one coordinator maintains dated measurement and approval records, coordinates eligible live or recorded item review when the vendor and item allow it, and hands off tracked shipment to each Illinois delivery address. For a multi-day celebration, the working list may include outfits for Sangeet, Haldi,
              Mehndi, the main ceremony, and reception across multiple family members. CeremonyVerse
              provides one family-facing contact for the sourcing responsibilities included in the
              written scope.
            </p>
          </div>
        </div>
      </section>

      {/* ─── ILLINOIS CITIES WE SERVE ────────────────────────────────────── */}
      <section style={{ padding: "48px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "1.8rem",
              fontWeight: 600,
              color: "#1f1f1f",
              textAlign: "center",
              marginBottom: "16px",
            }}
          >
            Illinois service areas
          </h2>
          <p
            style={{
              fontSize: "17px",
              lineHeight: 1.7,
              color: "#4d403a",
              textAlign: "center",
              marginBottom: "32px",
              maxWidth: "640px",
              margin: "0 auto 32px",
            }}
          >
            Families in these Illinois cities can ask about vendor and carrier availability:
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "12px",
            }}
          >
            {[
              { city: "Chicago", note: "Devon Avenue corridor" },
              { city: "Naperville", note: "Western suburb hub" },
              { city: "Schaumburg", note: "Northwest suburb" },
              { city: "Aurora", note: "Western suburb" },
              { city: "Evanston", note: "North suburb" },
              { city: "Oak Brook", note: "Western suburb" },
              { city: "Downers Grove", note: "Western suburb" },
              { city: "Bolingbrook", note: "Southwest suburb" },
              { city: "Peoria", note: "Central Illinois" },
              { city: "Champaign", note: "Central Illinois" },
              { city: "Springfield", note: "State capital" },
              { city: "Rockford", note: "Northern Illinois" },
            ].map((item) => (
              <div
                key={item.city + item.note}
                style={{
                  background: "#f9f6f3",
                  borderRadius: "10px",
                  padding: "16px",
                  border: "1px solid #e6dfd5",
                  textAlign: "center",
                }}
              >
                <p
                  style={{
                    fontWeight: 600,
                    fontSize: "17px",
                    color: "#1f1f1f",
                    marginBottom: "4px",
                  }}
                >
                  {item.city}
                </p>
                <p style={{ fontSize: "17px", color: "#7a6841" }}>{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRICING ──────────────────────────────────────────────────────── */}
      <section style={{ padding: "48px 24px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "1.8rem",
              fontWeight: 600,
              color: "#1f1f1f",
              textAlign: "center",
              marginBottom: "32px",
            }}
          >
            Pricing
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "20px",
            }}
          >
            {[
              {
                tier: "Free 30-Minute Consultation",
                price: "Free",
                desc: "Tell us about your wedding, your outfit needs, and your budget. We'll share how we can help — no obligation.",
              },
              {
                tier: "Groom Outfit Sourcing",
                price: "$150",
                desc: "One groom outfit — outfit cost, stitching, and shipping are client responsibility. Live video shopping, measurements, and approvals included.",
              },
              {
                tier: "Bridal Lehenga Sourcing",
                price: "$200",
                desc: "One bridal lehenga with free jewelry recommendations — lehenga cost, stitching, and shipping are client responsibility.",
              },
              {
                tier: "Guided Family Sourcing",
                price: "$799",
                desc: "Live shopping and order coordination for bride, groom, parents, and two siblings.",
              },
              {
                tier: "Full Bridal Concierge",
                price: "$2,499",
                desc: "One organized sourcing process for bride, groom, bridal party, and family for three events.",
              },
            ].map((item) => (
              <div
                key={item.tier}
                style={{
                  background: "#f9f6f3",
                  borderRadius: "14px",
                  padding: "24px",
                  border: "1px solid #e6dfd5",
                  textAlign: "center",
                }}
              >
                <h3
                  style={{
                    fontWeight: 600,
                    fontSize: "17px",
                    color: "#1f1f1f",
                    marginBottom: "4px",
                  }}
                >
                  {item.tier}
                </h3>
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "1.6rem",
                    fontWeight: 600,
                    color: "#7a6841",
                    marginBottom: "10px",
                  }}
                >
                  {item.price}
                </p>
                <p style={{ fontSize: "17px", lineHeight: 1.6, color: "#4d403a" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ────────────────────────────────────────────────────────── */}
      <section style={{ padding: "48px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "1.8rem",
              fontWeight: 600,
              color: "#1f1f1f",
              textAlign: "center",
              marginBottom: "32px",
            }}
          >
            Frequently Asked Questions for Illinois NRI Brides
          </h2>
          <div>
            {[
              {
                q: "Can we compare Devon Avenue quotes with an India option in writing?",
                a: "Yes. If you have collected written quotes along Devon Avenue in Chicago, CeremonyVerse organizes those quotes side-by-side with a documented India option — each with written specifications, price components, lead time, customization terms, and available remedy terms. No savings percentage is promised.",
              },
              {
                q: "Do you serve brides in cities outside Chicago, like Naperville, Schaumburg, or Aurora?",
                a: "Families across Illinois can request the same remote sourcing services. Delivery remains subject to the selected vendor, carrier service area, shipment terms, and customs clearance stated in the written quote.",
              },
              {
                q: "How do you ensure the quality of outfits before they ship to Illinois?",
                a: "Eligible sourcing tiers may include current item media, live review, or another documented pre-shipping check when the vendor and item allow it. The written scope identifies the review evidence, carrier terms, insurance options, tracking plan, and any remedy before shipment.",
              },
              {
                q: "Can you coordinate outfits for a multi-day Illinois Indian wedding?",
                a: "Yes. Illinois Indian weddings — particularly in Chicago and Naperville — are often grand multi-day events spanning Mehndi, Haldi, Sangeet, the main ceremony, and reception. We coordinate outfits for the entire wedding party across all ceremonies: bride, groom, bridesmaids, groomsmen, both families, and even ceremonial items. One point of contact managing everything end-to-end.",
              },
              {
                q: "How far ahead should we book Illinois tailors for alterations?",
                a: "Shops that handle Indian garment alterations along Devon Avenue and around Schaumburg and Naperville corridors are busiest April–June and October–November. CeremonyVerse builds a 14–21 day alteration buffer into the delivery plan and documents who owns fit after carrier handoff, so you are not relying on a last-week appointment.",
              },
              {
                q: "How long does shipping from India to Illinois take?",
                a: "Carrier timing depends on origin, destination, service level, shipment details, handoff, customs, and final-mile conditions. The written quote identifies the carrier, current estimate, required documents, customs responsibilities, tracking, and claim process; timing and assessments are not guaranteed.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                style={{
                  marginBottom: "24px",
                  paddingBottom: "24px",
                  borderBottom: "1px solid #e6dfd5",
                }}
              >
                <h3
                  style={{
                    fontWeight: 600,
                    fontSize: "16px",
                    color: "#1f1f1f",
                    marginBottom: "8px",
                  }}
                >
                  {faq.q}
                </h3>
                <p style={{ fontSize: "17px", lineHeight: 1.6, color: "#4d403a" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ────────────────────────────────────────────────────────── */}
      <section style={{ padding: "48px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "1.8rem",
              fontWeight: 600,
              color: "#1f1f1f",
              marginBottom: "16px",
            }}
          >
            Ready to start your wedding shopping?
          </h2>
          <p
            style={{
              fontSize: "17px",
              lineHeight: 1.7,
              color: "#4d403a",
              marginBottom: "24px",
            }}
          >
            Book a free 30-minute consultation or message us on WhatsApp at +1 (215) 341-9990. We&apos;ll
            explain how the available CeremonyVerse tiers may support your Illinois family with
            confidence.
          </p>
          <a
            href="https://wa.me/12153419990?text=Hi%2C%20I%27m%20interested%20in%20CeremonyVerse%20services."
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              background: "#7a6841",
              color: "#fff",
              padding: "13px 30px",
              borderRadius: "999px",
              fontSize: "17px",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            WhatsApp Us Now
          </a>
        </div>
      </section>

      {/* ─── OTHER STATES WE SERVE ───────────────────────────────────────── */}
      <section style={{ padding: "48px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center" }}>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "1.4rem",
              fontWeight: 600,
              color: "#1f1f1f",
              marginBottom: "20px",
            }}
          >
            Other state guides
          </h2>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "10px",
            }}
          >
            {[
              { label: "New York", url: "/indian-wedding-shopping-new-york/" },
              { label: "New Jersey", url: "/indian-wedding-shopping-new-jersey/" },
              { label: "California", url: "/indian-wedding-shopping-california/" },
              { label: "Texas", url: "/indian-wedding-shopping-texas/" },
              { label: "NY Bridal Wear", url: "/indian-bridal-wear-new-york-new-jersey/" },
            ].map((item) => (
              <Link
                key={item.url}
                href={item.url}
                style={{
                  display: "inline-block",
                  padding: "8px 16px",
                  background: "#f9f6f3",
                  border: "1px solid #e6dfd5",
                  borderRadius: "999px",
                  fontSize: "17px",
                  color: "#4d403a",
                  textDecoration: "none",
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

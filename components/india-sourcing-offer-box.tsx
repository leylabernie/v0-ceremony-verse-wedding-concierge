import Link from "next/link"

const STRIPE_BRIDAL_LEHENGA_URL = "https://buy.stripe.com/6oUeVcguu7yj27H6dPeUU06"

/**
 * High-visibility inline conversion box for bridal lehenga sourcing from India.
 * Uses inline styles so rendering stays consistent across blog articles that mix
 * inline CSS and Tailwind classes. Uses <h3> (not <h2>) so article heading
 * hierarchy and BlogFeasibilityInvitation placement after the 2nd H2 stay intact.
 */
export function IndiaSourcingOfferBox() {
  return (
    <aside
      aria-label="Bridal lehenga sourcing offer"
      data-india-sourcing-offer="true"
      style={{
        background: "#1f1f1f",
        border: "1.5px solid #c5a059",
        borderRadius: "12px",
        padding: "1.75rem",
        margin: "2rem 0",
        color: "#f8f6f2",
        boxShadow: "0 10px 28px rgba(31, 31, 31, 0.12)",
      }}
    >
      <p
        style={{
          color: "#c5a059",
          fontSize: "0.75rem",
          fontWeight: 700,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          margin: "0 0 0.65rem",
          lineHeight: 1.4,
        }}
      >
        Bridal Lehenga Concierge · Flat $200 Fee
      </p>
      <h3
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(1.35rem, 2.6vw, 1.7rem)",
          fontWeight: 600,
          color: "#f8f6f2",
          lineHeight: 1.25,
          margin: "0 0 0.85rem",
        }}
      >
        Skip the WhatsApp Scams &amp; Sizing Guesswork — Let Mini Source Your Bridal Lehenga From India ($200)
      </h3>
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "1rem",
          lineHeight: 1.65,
          color: "#e8dfd2",
          margin: "0 0 1.25rem",
        }}
      >
        Get live video shopping from vetted Surat &amp; Mumbai boutiques, custom measurement verification, pre-shipping inspection, and free bridal jewelry recommendations.
      </p>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "0.85rem 1.25rem",
        }}
      >
        <a
          href={STRIPE_BRIDAL_LEHENGA_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            background: "#c5a059",
            color: "#1f1f1f",
            padding: "0.8rem 1.5rem",
            borderRadius: "999px",
            fontSize: "0.95rem",
            fontWeight: 700,
            textDecoration: "none",
            lineHeight: 1.2,
          }}
        >
          Book $200 Bridal Lehenga Sourcing →
        </a>
        <Link
          href="/pricing/#sourcing"
          style={{
            color: "#e8cf9d",
            fontSize: "0.875rem",
            textDecoration: "underline",
            textUnderlineOffset: "4px",
            lineHeight: 1.4,
          }}
        >
          Compare $150 Groom, $799 Guided Family Sourcing &amp; $2,499 Full Bridal Concierge tiers
        </Link>
      </div>
      <p
        style={{
          fontSize: "0.78rem",
          lineHeight: 1.5,
          color: "#bfb5a6",
          margin: "1rem 0 0",
        }}
      >
        Flat service fee only — lehenga cost, stitching, shipping, and import duties are separate.
      </p>
    </aside>
  )
}

export default IndiaSourcingOfferBox

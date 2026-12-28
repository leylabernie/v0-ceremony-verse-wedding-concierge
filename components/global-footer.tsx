import Link from "next/link";
import { YOUTUBE_CHANNEL_URL } from "@/lib/youtube";

/**
 * Lightweight server-rendered footer — added to layout.tsx so it renders
 * on every page. It keeps the primary visitor paths accessible without
 * repeating the full location-page inventory or a hidden keyword block.
 */
const serviceLinks = [
  { label: "Destination Wedding Planning", href: "/destination-wedding-planning/" },
  { label: "Mexico Wedding Planner", href: "/indian-destination-wedding-planner-mexico/" },
  { label: "India Wedding Shopping", href: "/buy-indian-wedding-outfits-from-india/" },
  { label: "Bridal Lehenga Guide", href: "/blog/how-to-buy-bridal-lehenga-from-india-usa/" },
  { label: "Groom Sherwani Guide", href: "/blog/how-to-buy-sherwani-from-india-usa/" },
  { label: "Bridesmaid & Family Outfits", href: "/bridesmaid-and-family-outfits-from-india/" },
  { label: "Jewelry & Accessories", href: "/wedding-accessories-and-ceremony-items-from-india/" },
];

const destinationLinks = [
  { label: "Destination Overview", href: "/destinations/" },
  { label: "Resort Profiles", href: "/resorts/" },
  { label: "Cancún Indian Weddings", href: "/destinations/cancun-indian-wedding/" },
  { label: "Riviera Maya Indian Weddings", href: "/destinations/riviera-maya-indian-wedding/" },
  { label: "Los Cabos Indian Weddings", href: "/destinations/los-cabos-indian-wedding/" },
  { label: "Jamaica Indian Weddings", href: "/destinations/jamaica-indian-wedding/" },
  { label: "Punta Cana Indian Weddings", href: "/destinations/punta-cana-indian-wedding/" },
  { label: "Complete Wedding Cost", href: "/indian-destination-wedding-cost/" },
  { label: "Mexico Room Blocks", href: "/indian-wedding-room-block-mexico/" },
];

const ceremonyLinks = [
  { label: "Mehndi & Haldi Outfits", href: "/mehndi-outfits-usa/" },
  { label: "Sangeet Outfits", href: "/sangeet-outfits-usa/" },
  { label: "Baraat Outfits", href: "/baraat-outfits-usa/" },
  { label: "Reception Outfits", href: "/reception-outfits-usa/" },
  { label: "Gujarati Wedding Outfits", href: "/blog/gujarati-wedding-outfit-guide/" },
];

const companyLinks = [
  { label: "NRI Gujarati Wedding Planning Guide", href: "/nri-gujarati-wedding-planning-guide/" },
  { label: "NRI Gujarati Parents Guide", href: "/nri-gujarati-parents-guide-destination-wedding/" },
  { label: "12-Month Wedding Timeline", href: "/nri-gujarati-wedding-timeline-12-months/" },
  { label: "How It Works", href: "/how-it-works/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Preview Client Portal", href: "/portal/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Blog", href: "/blog/" },
  { label: "Wedding Planning Tools", href: "/planning-tools/" },
  { label: "Resort Contract Checklist", href: "/resort-contract-checklist/" },
  { label: "Wedding Planning Reels", href: "/reels/" },
  { label: "Free Guides", href: "/free-guides/" },
  { label: "About", href: "/about/" },
  { label: "Meet Mini — Founder", href: "/about/mini/" },
  { label: "Articles by Mini", href: "/blog/author/mini/" },
  { label: "Family Wedding Experience", href: "/real-weddings/" },
  { label: "Contact", href: "/contact/" },
  { label: "For Wedding Vendors", href: "/vendors/" },
];

export function GlobalFooter() {
  return (
    <footer style={{ background: "#f9f6f3", borderTop: "1px solid #e6dfd5" }}>
      {/* Main footer grid */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px 32px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: "32px",
        }}>
          {/* Brand column */}
          <div>
            <Link href="/" style={{ textDecoration: "none" }}>
              <span style={{ fontSize: "1.25rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#1f1f1f" }}>
                CEREMONY<span style={{ fontWeight: 300, color: "#7a6841" }}>VERSE</span>
              </span>
            </Link>
            <p style={{ fontSize: "13px", color: "#4d403a", lineHeight: 1.6, marginTop: "8px" }}>
              Gujarati and Hindu destination-wedding planning across Mexico, Jamaica, and Punta Cana,
              with optional India wedding-outfit sourcing for families across the USA and Canada.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginTop: "12px" }}>
              <a href="mailto:bhamini@ceremonyverse.com" style={{ fontSize: "12px", color: "#7a6841", textDecoration: "none" }}>
                bhamini@ceremonyverse.com
              </a>
              <a href="https://wa.me/12153419990" target="_blank" rel="noopener noreferrer" style={{ fontSize: "12px", color: "#7a6841", textDecoration: "none" }}>
                WhatsApp or call +1 (215) 341-9990
              </a>
              <a
                href="https://www.instagram.com/ceremonyverseweddings/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: "12px", color: "#7a6841", textDecoration: "none" }}
              >
                Follow @ceremonyverseweddings on Instagram
              </a>
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="me noopener noreferrer"
                style={{ fontSize: "12px", color: "#7a6841", textDecoration: "none" }}
              >
                Watch the CeremonyVerse YouTube channel
              </a>
              <a
                href="https://www.trustpilot.com/review/ceremonyverse.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: "12px", color: "#7a6841", textDecoration: "none" }}
              >
                Independent reviews
              </a>
              <Link href="/how-it-works/" style={{ fontSize: "12px", color: "#7a6841", textDecoration: "none" }}>
                Review the complete planning process →
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#5e4a40", fontWeight: 600, marginBottom: "12px" }}>Services</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
              {serviceLinks.map((l) => (
                <li key={`${l.label}-${l.href}`}>
                  <Link href={l.href} style={{ fontSize: "13px", color: "#4d403a", textDecoration: "none" }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#5e4a40", fontWeight: 600, marginBottom: "12px" }}>Destinations</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
              {destinationLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} style={{ fontSize: "13px", color: "#4d403a", textDecoration: "none" }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#5e4a40", fontWeight: 600, marginBottom: "12px" }}>By Ceremony</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
              {ceremonyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} style={{ fontSize: "13px", color: "#4d403a", textDecoration: "none" }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#5e4a40", fontWeight: 600, marginBottom: "12px" }}>Company</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} style={{ fontSize: "13px", color: "#4d403a", textDecoration: "none" }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid #e6dfd5" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
          <p style={{ fontSize: "11px", color: "#5e4a40" }}>© {new Date().getFullYear()} CeremonyVerse. All rights reserved.</p>
          <div style={{ display: "flex", gap: "16px" }}>
            <Link href="/privacy/" style={{ fontSize: "11px", color: "#5e4a40", textDecoration: "none" }}>Privacy Policy</Link>
            <span style={{ color: "#e6dfd5" }}>·</span>
            <Link href="/terms/" style={{ fontSize: "11px", color: "#5e4a40", textDecoration: "none" }}>Terms of Service</Link>
          </div>
        </div>
        {/* Booking portal + host-agency disclosure (see agents.md disclosure rule) */}
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 16px", display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "6px 16px" }}>
          <a
            href="https://ceremonyversetravel.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: "11px", fontWeight: 600, color: "#7a6841", textDecoration: "none" }}
          >
            Book Resorts & Cruises
          </a>
          <p style={{ fontSize: "11px", color: "#5e4a40", margin: 0 }}>
            CeremonyVerse Travel is an independent affiliate of A.S.A.P. Cruises Inc. / OutsideAgents.com. Florida Seller of Travel No. FST ST15578 · California Seller of Travel No. 2090937-50 · Washington UBID No. 603189022.
          </p>
        </div>
        {/* Origin-story disclosure + Founding Families program terms */}
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 16px" }}>
          <p style={{ fontSize: "11px", color: "#5e4a40", margin: 0 }}>
            Event photography on this site depicts the family destination wedding in Mexico planned by Mini that inspired CeremonyVerse. It is presented as the company&apos;s origin story and is not presented as a client event. Founding Family events will be featured with written consent as they complete.
          </p>
          <p style={{ fontSize: "11px", color: "#5e4a40", margin: "4px 0 0" }}>
            Founding Families pricing is a limited program for the first five planning contracts; participation terms, including media and review consent, are part of the written planning agreement.
          </p>
        </div>
      </div>
    </footer>
  );
}

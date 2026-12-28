"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export type MobileStickyConfig =
  | { mode: "hidden" }
  | {
      mode: "guide-dual"
      auditLabel: string
      auditHref: string
      callLabel: string
      callHref: string
    }
  | {
      mode: "default"
      prompt: string
      consultationHref: string
      ctaLabel: string
    }

export function getMobileStickyConfig(pathname: string): MobileStickyConfig {
  const path = pathname || "/"
  if (path.startsWith("/schedule") || path.startsWith("/booking-confirmed")) {
    return { mode: "hidden" }
  }
  const calculatorPage = path.startsWith("/planning-tools")
  const homePage = path === "/"
  const destinationPage =
    path.startsWith("/indian-wedding-coordination-mexico") ||
    path.startsWith("/indian-destination-wedding-planner-mexico") ||
    path.startsWith("/gujarati-destination-wedding-mexico") ||
    path.startsWith("/destination-wedding-planning") ||
    path.startsWith("/indian-destination-wedding-cost") ||
    path.startsWith("/indian-wedding-room-block-mexico") ||
    path.startsWith("/nri-gujarati-") ||
    path.startsWith("/destinations") ||
    path.startsWith("/resorts") ||
    path.startsWith("/guides")
  const blogPage = path.startsWith("/blog")

  if (blogPage || destinationPage) {
    const fromPrefix = blogPage ? "mobile-blog" : "mobile-guide"
    return {
      mode: "guide-dual",
      auditLabel: "Audit My Resort Quote ($300)",
      auditHref: `/destination-wedding-feasibility-plan/?from=${fromPrefix}-audit-300`,
      callLabel: "Free 30-Min Call",
      callHref: `/schedule/?from=${fromPrefix}-free-call`,
    }
  }

  return {
    mode: "default",
    prompt: calculatorPage
      ? "Need help with these numbers?"
      : homePage
        ? "Planning or sourcing your wedding?"
        : "Questions about CeremonyVerse?",
    consultationHref: homePage
      ? "/schedule/?from=mobile-home"
      : calculatorPage
        ? "/schedule/?from=mobile-calculator"
        : "/schedule/?from=mobile-consultation",
    ctaLabel: "Free Consultation",
  }
}

export default function MobileStickyCTA() {
  const pathname = usePathname() || "/"
  const config = getMobileStickyConfig(pathname)

  if (config.mode === "hidden") return null

  if (config.mode === "guide-dual") {
    return (
      <div
        data-mobile-sticky-mode="guide-dual"
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 40,
          background: "#1f1f1f",
          borderTop: "1px solid rgba(197, 160, 89, 0.45)",
          padding: "10px 12px",
          boxShadow: "0 -2px 12px rgba(0,0,0,0.18)",
        }}
        className="cv-mobile-sticky-cta flex items-center gap-2 min-[1280px]:hidden"
      >
        <Link
          href={config.auditHref}
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-[#c5a059] px-3 py-2 text-center text-xs font-bold leading-tight !text-[#1f1f1f] no-underline"
        >
          {config.auditLabel}
        </Link>
        <Link
          href={config.callHref}
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-white/60 bg-transparent px-3.5 py-2 text-center text-xs font-semibold leading-tight !text-white no-underline"
        >
          {config.callLabel}
        </Link>
      </div>
    )
  }

  return (
    <div
      data-mobile-sticky-mode="default"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        background: "var(--cv-accent)",
        padding: "12px 16px",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px",
        boxShadow: "0 -2px 12px rgba(0,0,0,0.12)",
      }}
      className="cv-mobile-sticky-cta flex min-[1280px]:hidden"
    >
      <p style={{ color: "#fff", fontSize: "0.9rem", fontWeight: 500, margin: 0, lineHeight: 1.3 }}>
        {config.prompt}
      </p>
      <Link
        href={config.consultationHref}
        style={{
          background: "#fff",
          color: "var(--cv-accent)",
          fontWeight: 700,
          fontSize: "0.9rem",
          padding: "8px 16px",
          borderRadius: "999px",
          whiteSpace: "nowrap",
          textDecoration: "none",
          letterSpacing: "0.02em",
        }}
      >
        {config.ctaLabel}
      </Link>
    </div>
  )
}

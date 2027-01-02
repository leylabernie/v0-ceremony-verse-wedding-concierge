import { NextRequest, NextResponse } from "next/server"

/**
 * Single-hop canonicalization (GSC 1-hop to 200):
 * - non-www → www (https)
 * - missing trailing slash → slash (pages, not files)
 * - legacy / non-canonical → canonical 200 trailing-slash URL
 * All combined into ONE 308 to https://www.ceremonyverse.com/.../
 * to avoid multi-hop chains (non-www → www → slash → new-slug).
 * API routes are rewritten (not redirected) for Stripe webhooks.
 */

export const LEGACY_MAP: Record<string, string> = {
  "/avoid-indian-wedding-shopping-scams": "/blog/indian-wedding-outfit-scams-nri-brides/",
  "/baraat-outfit-shopping": "/baraat-outfits-usa/",
  "/blog/author": "/blog/author/mini/",
  "/blog/cost-of-sourcing-indian-wedding-outfits-from-india": "/blog/how-much-does-bridal-lehenga-cost-india-2026/",
  "/blog/gujarati-wedding-planning-guide": "/blog/gujarati-wedding-outfit-guide/",
  "/blog/how-i-sourced-my-sons-mexico-wedding-outfits-from-surat": "/blog/mexico-wedding-wardrobe-sourcing-from-india/",
  "/blog/how-to-plan-gujarati-hindu-destination-wedding-mexico": "/gujarati-destination-wedding-mexico/",
  "/blog/indian-wedding-jewelry-customs-shipping-usa": "/blog/shipping-indian-wedding-outfits-usa-customs-duties/",
  "/blog/indian-wedding-outfit-cost-guide-usa": "/blog/how-much-does-bridal-lehenga-cost-india-2026/",
  "/blog/indian-wedding-shopping-timeline-checklist": "/blog/when-to-order-indian-wedding-outfits-nri-bride/",
  "/blog/nri-bridal-lehenga-sizing-guide": "/blog/how-to-take-lehenga-measurements-at-home/",
  "/blog/nri-guide-perfect-fits-custom-indian-wedding-attire": "/blog/how-to-take-lehenga-measurements-at-home/",
  "/blog/sherwani-vs-bandhgala-groom-guide": "/blog/",
  "/blog/when-should-nri-brides-order-wedding-outfits-india": "/blog/when-to-order-indian-wedding-outfits-nri-bride/",
  "/bridal": "/blog/how-to-buy-bridal-lehenga-from-india-usa/",
  "/bridesmaids": "/bridesmaid-and-family-outfits-from-india/",
  "/budget-calculator": "/planning-tools/budget-tracker/",
  "/buy-bridal-lehenga-from-india-usa": "/blog/how-to-buy-bridal-lehenga-from-india-usa/",
  "/buy-sherwani-from-india-usa": "/blog/how-to-buy-sherwani-from-india-usa/",
  "/ceremonial": "/wedding-accessories-and-ceremony-items-from-india/",
  "/ceremonial-outfits-from-india": "/buy-indian-wedding-outfits-from-india/",
  "/ceremonyverse-brochure.pdf": "/planning-tools/ceremony-timeline/",
  "/ceremonyverse-intake-questionnaire.pdf": "/consultation-questionnaire/",
  "/ceremonyverse-service-agreement.pdf": "/terms/",
  "/consultation": "/schedule/",
  "/costs": "/indian-destination-wedding-cost/",
  "/destinations/resorts": "/resorts/",
  "/downloads/ceremonyverse-family-coordination-tracker.csv": "/planning-tools/family-responsibility-map/",
  "/downloads/ceremonyverse-family-responsibility-map.csv": "/planning-tools/family-responsibility-map/",
  "/family": "/bridesmaid-and-family-outfits-from-india/",
  "/forms/virtual-shopping": "/buy-indian-wedding-outfits-from-india/",
  "/free-resources": "/free-guides/",
  "/fusion-wedding-planner": "/indian-destination-wedding-planner-mexico/",
  "/gifts": "/blog/indian-wedding-return-gifts-bulk-usa/",
  "/groom": "/blog/how-to-buy-sherwani-from-india-usa/",
  "/groomsmen": "/groomsmen-outfit-coordination-new-jersey/",
  "/guides": "/free-guides/",
  "/guides/hard-rock-riviera-maya-wedding-planning": "/resorts/hard-rock-riviera-maya-indian-wedding/",
  "/guides/lopesan-costa-bavaro-wedding-planning": "/resorts/lopesan-costa-bavaro-indian-wedding/",
  "/guides/moon-palace-cancun-wedding-planning": "/resorts/moon-palace-cancun-indian-wedding/",
  "/gujarati-wedding-outfits-usa": "/blog/gujarati-wedding-outfit-guide/",
  "/heritage-harmony": "/",
  "/heritage-harmony-guide": "/",
  "/home": "/",
  "/how-to-buy-bridal-lehenga-from-india-to-usa": "/blog/how-to-buy-bridal-lehenga-from-india-usa/",
  "/india-sourcing-price-guide.pdf": "/buy-indian-wedding-outfits-from-india/",
  "/indian-bridal-wear-california": "/indian-wedding-shopping-california/",
  "/indian-bridal-wear-texas": "/indian-wedding-shopping-texas/",
  "/indian-destination-wedding-mexico-guide": "/blog/indian-destination-wedding-mexico-complete-guide/",
  "/indian-wedding-coordination-mexico": "/indian-destination-wedding-planner-mexico/",
  "/indian-wedding-guest-dresses": "/indian-wedding-guest-outfits-usa/",
  "/indian-wedding-outfit-sizing-guide": "/blog/how-to-take-lehenga-measurements-at-home/",
  "/indian-wedding-outfits-shipping-to-usa": "/blog/shipping-indian-wedding-outfits-usa-customs-duties/",
  "/indian-wedding-planner-new-jersey": "/indian-wedding-shopping-new-jersey/",
  "/indian-wedding-planner-philadelphia": "/indian-destination-wedding-planner-mexico/",
  "/indian-wedding-shopping-australia": "/",
  "/indian-wedding-shopping-new-zealand": "/",
  "/indian-wedding-shopping-uk": "/",
  "/jewelry": "/blog/how-to-choose-indian-wedding-jewelry-usa/",
  "/journey": "/how-it-works/",
  "/kanchipuram-silk-sarees-usa": "/blog/how-to-buy-authentic-kanchipuram-silk-sarees-online-usa/",
  "/link-to-us": "/about/",
  "/menu-planner": "/planning-tools/budget-tracker/",
  "/mexico-destination-wedding": "/blog/indian-destination-wedding-mexico-complete-guide/",
  "/mexico-indian-destination-weddings": "/indian-destination-wedding-planner-mexico/",
  "/muhurat": "/nri-gujarati-wedding-rituals-explained/",
  "/our-story": "/about/",
  "/partner-with-us": "/vendors/",
  "/pets": "/buy-indian-wedding-outfits-from-india/",
  "/planning-tools/budget": "/planning-tools/budget-tracker/",
  "/planning-tools/guest-logistics": "/planning-tools/guest-list/",
  "/planning-tools/resort-comparison": "/planning-tools/strategy-matcher/",
  "/planning-tools/room-block-matrix": "/planning-tools/",
  "/planning-tools/shipping-customs": "/planning-tools/",
  "/privacy-policy": "/privacy/",
  "/quiz": "/planning-tools/strategy-matcher/",
  "/refund-policy": "/terms/",
  "/resources": "/free-guides/",
  "/services": "/indian-destination-wedding-planner-mexico/",
  "/services/bridal-lehengas": "/buy-indian-wedding-outfits-from-india/",
  "/services/intercultural-indian-weddings": "/indian-destination-wedding-planner-mexico/",
  "/shop-from-india": "/buy-indian-wedding-outfits-from-india/",
  "/shopping-from-india": "/buy-indian-wedding-outfits-from-india/",
  "/sitemap-images": "/sitemap-images.xml",
  "/sourcing-disclaimer": "/contact/",
  "/south-indian-christian-wedding-outfits-usa": "/blog/south-indian-christian-wedding-outfit-guide/",
  "/start-planning": "/schedule/",
  "/swatch-box": "/buy-indian-wedding-outfits-from-india/",
  "/terms-of-service": "/terms/",
  "/tools/baraat-event-planner": "/planning-tools/baraat-event-planner/",
  "/tools/catering-deadline-tracker": "/planning-tools/catering-deadline-tracker/",
  "/tools/room-block-matrix": "/planning-tools/",
  "/welcomebags": "/guest-logistics-gift-checklist/",
  "/wedding-gifts-from-india": "/blog/indian-wedding-return-gifts-bulk-usa/",
  "/wedding-glossary": "/faq/",
  "/wedding-outfit-checklist.pdf": "/blog/indian-wedding-outfit-checklist-every-ceremony/",
}

const CANONICAL_ORIGIN = "https://www.ceremonyverse.com"

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  const search = request.nextUrl.search

  if (pathname.startsWith("/_next/")) {
    return NextResponse.next()
  }

  // API: strip trailing slash via rewrite (no redirect) for Stripe webhooks
  if (pathname === "/api" || pathname.startsWith("/api/")) {
    if (pathname.length > 5 && pathname.endsWith("/")) {
      const rewritten = request.nextUrl.clone()
      rewritten.pathname = pathname.replace(/\/+$/, "")
      return NextResponse.rewrite(rewritten)
    }
    return NextResponse.next()
  }

  const hasExt = /\.[^/]+$/.test(pathname)
  if (hasExt && !LEGACY_MAP[pathname] && !LEGACY_MAP[pathname.replace(/\/+$/, "")]) {
    const host = request.headers.get("host")?.replace(/:.*$/, "") ?? request.nextUrl.hostname
    if (host === "ceremonyverse.com") {
      const destUrl = new URL(pathname + search, CANONICAL_ORIGIN)
      return NextResponse.redirect(destUrl.toString(), 308)
    }
    return NextResponse.next()
  }

  const host = request.headers.get("host")?.replace(/:.*$/, "") ?? request.nextUrl.hostname
  const isNonWww = host === "ceremonyverse.com"
  const isRoot = pathname === "/"
  const needsSlash = !isRoot && !pathname.endsWith("/") && !hasExt

  const normalized = pathname.replace(/\/+$/, "") || "/"
  const legacyDest = LEGACY_MAP[pathname] ?? LEGACY_MAP[normalized] ?? null

  const isLegacyRoot = legacyDest === "/"
  const needsLegacy = !!legacyDest && !(isLegacyRoot && pathname === "/" && !isNonWww)

  const needsRedirect = isNonWww || needsSlash || needsLegacy

  if (!needsRedirect) {
    return NextResponse.next()
  }

  let destPath: string
  if (legacyDest) {
    destPath = legacyDest
  } else if (needsSlash) {
    destPath = `${pathname}/`
  } else {
    destPath = pathname
  }

  const destUrl = new URL(destPath + search, CANONICAL_ORIGIN)

  const isTempReview = pathname === "/review" || pathname === "/review/"
  return NextResponse.redirect(destUrl.toString(), isTempReview ? 302 : 308)
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}

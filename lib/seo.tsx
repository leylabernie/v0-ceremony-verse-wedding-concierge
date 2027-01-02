import { agencyFields } from "@/lib/schema"
/**
 * SEO helpers for CeremonyVerse.
 *
 * Metadata and JSON-LD are rendered server-side so search engines and AI
 * discovery systems receive the same destination-first entity definition.
 */

import type { Metadata } from "next"
import React from "react"
import { mexicoPackages } from "@/lib/mexico-packages"
import { destinationFeasibilityPlan } from "@/lib/destination-feasibility-plan"
import { YOUTUBE_CHANNEL_URL } from "@/lib/youtube"

// Base URL is env-driven so preview/staging deployments can override it;
// production falls back to the canonical www domain. Trailing slash stripped
// so URL joins never double up.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ceremonyverse.com"
).replace(/\/$/, "")
export const SITE_NAME = "CeremonyVerse"
export const SITE_EMAIL = "bhamini@ceremonyverse.com"
export const SITE_PHONE = "+12153419990"
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/proof/family-destination-baarat.webp`
// Raster logo for structured data. Google does not support SVG URLs for
// Organization/LocalBusiness logo properties, so schema blocks reference
// this 512x512 PNG (rendered from app/icon.svg - same brand mark). The
// favicon/browser icons remain SVG and are unchanged.
export const BRAND_LOGO_URL = `${SITE_URL}/assets/brand/ceremonyverse-logo-512.png`

const BRAND_SUFFIX = ` | ${SITE_NAME}`
const MAX_SERP_TITLE_LENGTH = 60
const MAX_SERP_DESCRIPTION_LENGTH = 158

const SERP_TITLE_OVERRIDES: Record<string, string | { absolute: string }> = {
  "/": "Indian Destination Wedding Planner — Mexico & Caribbean",
  "/avoid-indian-wedding-shopping-scams/": "Avoid Indian Wedding Shopping Scams — NRI Buyer Guide",
  "/blog/author/mini/": "Articles by Mini Patel — Founder",
  "/blog/custom-sherwani-sizing-guide-india-usa/": "Custom Sherwani Sizing Guide for U.S. Grooms",
  "/blog/gujarati-wedding-outfit-guide/": "Gujarati Wedding Outfit Guide by Ceremony",
  "/blog/how-to-take-lehenga-measurements-at-home/": "How to Measure for a Bridal Lehenga at Home",
  "/blog/indian-wedding-outfit-checklist-every-ceremony/": "Indian Wedding Outfit Checklist: Every Ceremony Guide",
  "/blog/indian-wedding-outfit-scams-nri-brides/": "Avoid Indian Wedding Outfit Scams (NRI)",
  "/blog/nri-wedding-planning-timeline/": "12-Month NRI Destination Wedding Timeline",
  "/blog/shipping-indian-wedding-outfits-usa-customs-duties/": "Shipping Indian Wedding Outfits to the U.S.",
  "/blog/south-indian-christian-wedding-outfit-guide/": "South Indian Christian Wedding Outfit Guide",
  "/blog/when-to-order-indian-wedding-outfits-nri-bride/": "When to Order Indian Wedding Outfits (NRI)",
  "/blog/us-tariffs-indian-wedding-outfits-2026/": "2026 U.S. Tariffs on Indian Wedding Outfits",
  "/blog/indian-destination-wedding-mexico-complete-guide/": "Indian Destination Wedding in Mexico Guide",
  "/destinations/cancun-indian-wedding/": "Indian Destination Weddings in Cancún",
  "/destinations/jamaica-indian-wedding/": "Indian Destination Weddings in Jamaica",
  "/destinations/los-cabos-indian-wedding/": "Indian Destination Weddings in Los Cabos",
  "/indian-destination-wedding-cost/": "Indian Destination Wedding Cost Breakdown",
  "/indian-destination-wedding-planner-mexico/": {
    absolute: "Indian Destination Wedding Planner Mexico (2026)",
  },
  "/blog/indian-wedding-catering-mexico-all-inclusive-resorts/": {
    absolute: "Mexico Indian Wedding Catering: Jain, Satvik & Fees",
  },
  "/resorts/hyatt-inclusive-collection-indian-wedding/": {
    absolute: "Hyatt All-Inclusive Indian Weddings: Costs & Rules",
  },
  "/resorts/moon-palace-cancun-indian-wedding/": "Moon Palace Cancún Indian Wedding Guide",
  "/blog/south-asian-destination-wedding-guide/": "South Asian Destination Wedding Room Blocks Guide",
  "/destination-decision-map/": "Destination Wedding Decision Map — Mexico & Caribbean",
  "/guest-logistics-gift-checklist/": "Indian Wedding Guest & Gift Checklist",
  "/gujarati-destination-wedding-planning-toronto/": "Gujarati Destination Wedding Planning — Toronto & GTA",
  "/groomsmen-outfit-coordination-new-jersey/": "Groomsmen Outfit Coordination from India — New Jersey",
  "/blog/how-to-buy-bridal-lehenga-from-india-usa/": "How to Buy a Bridal Lehenga from India to USA & Canada",
  "/indian-wedding-guest-outfits-usa/": "Indian Wedding Guest Outfits — Sourced from India to USA",
  "/kanchipuram-silk-sarees-usa/": "Buy Kanchipuram Silk Sarees from India — USA Delivery",
  "/mehndi-outfits-usa/": "Mehndi Ceremony Outfits — Sourced from India to USA",
  "/nri-gujarati-wedding-planning-guide/": "NRI Gujarati Wedding Planning Guide — Mexico & Caribbean",
  "/nri-gujarati-wedding-timeline-12-months/": "NRI Gujarati Wedding Timeline — 12-Month Checklist",
  "/planning-tools/": "Indian Destination Wedding Planning Tools",
  "/real-weddings/": "Three Family Weddings in Mexico — Honest Lessons Learned",
  "/resorts/": "Indian Destination Wedding Resort Profiles & Packages",
  "/sangeet-outfits-usa/": "Sangeet Ceremony Outfits — Sourced from India to USA",
  "/services/bridal-lehengas/": "Bridal Lehenga Sourcing Service — Custom from India",
  "/south-asian-destination-wedding-planning-new-york/": "South Asian Destination Wedding Planning — New York",
}

const SERP_DESCRIPTION_OVERRIDES: Record<string, string> = {
  "/": "Plan your Gujarati or Hindu wedding in Mexico, Jamaica or Punta Cana. Get help with resorts, ceremonies and guest logistics. Free 30-minute consultation.",
  "/about/": "Learn how CeremonyVerse combines firsthand family destination-wedding experience in Mexico with transparent fee-only planning and India wardrobe coordination.",
  "/blog/author/mini/": "Destination-wedding and India-sourcing guides written by Mini Patel, founder of CeremonyVerse — grounded in three family weddings in Mexico.",
  "/blog/hidden-resort-fees-4-day-indian-wedding-cancun/": "Private-event minimums, outside-vendor fees, production charges, day passes, and taxes that a 4-day Indian wedding in Cancún adds beyond the base room rate.",
  "/blog/how-to-buy-authentic-kanchipuram-silk-sarees-online-usa/": "Evaluate seller claims, Silk Mark documentation, fiber and zari representations, landed costs, and delivery terms when sourcing Kanchipuram sarees from India.",
  "/blog/how-to-take-lehenga-measurements-at-home/": "Exact step-by-step lehenga, choli, and blouse measurements you can take at home for custom India tailoring—avoid costly alterations before shipping.",
  "/blog/indian-wedding-outfit-scams-nri-brides/": "Spot fake boutique photos, hidden tailoring fees, and shipping traps when ordering bridal lehengas from India to the U.S.—plus safe verification steps.",
  "/blog/when-to-order-indian-wedding-outfits-nri-bride/": "Month-by-month timeline for NRI brides buying custom lehengas, sherwanis, family outfits from India—including shipping and alteration buffers.",
  "/blog/custom-sherwani-sizing-guide-india-usa/": "How to measure shoulder, chest, sleeve, and kurta length for custom Indian sherwanis—with fit checks and alteration buffers for U.S. delivery.",
  "/blog/nri-wedding-planning-timeline/": "Month-by-month checklist for U.S. and Canadian families planning a multi-day Indian destination wedding: resort contracts, rooms, outfits, and vendors.",
  "/blog/gujarati-wedding-outfit-guide/": "What the bride, groom, and family wear for Garba, Pithi, Mandap Muhurat, and Reception—plus custom India sourcing and U.S. delivery timelines.",
  "/blog/south-indian-christian-wedding-outfit-guide/": "Madhuram Veppu, Church & Reception outfit checklist for NRI brides & families—plus U.S. sizing, custom tailoring, and India shipping timelines.",
  "/blog/shipping-indian-wedding-outfits-usa-customs-duties/": "Understand U.S. customs duties, DHL/FedEx shipping rates, and delivery timelines when importing bridal lehengas and family outfits from India.",
  "/blog/us-tariffs-indian-wedding-outfits-2026/": "How 2026 U.S. import duties and customs rules affect bridal lehengas, sherwanis, and bulk family outfit orders shipped from India—with cost tips.",
  "/blog/indian-wedding-catering-mexico-all-inclusive-resorts/": "Learn how Mexico all-inclusive resorts handle Indian, satvik & Jain wedding menus, outside-chef rules, fees, and what to confirm in writing first.",
  "/blog/indian-destination-wedding-mexico-complete-guide/": "Complete 4-day plan, real host budgets, resort comparisons, baraat rules, and Indian/Jain catering options for weddings in Cancún and Riviera Maya.",
  "/blog/south-asian-destination-wedding-guide/": "How to structure multi-day room blocks at all-inclusive resorts in Mexico and the Caribbean for Gujarati and Hindu weddings, concessions, and event venues.",
  "/destinations/jamaica-indian-wedding/": "Compare Montego Bay and Ocho Rios resorts for multi-day Hindu and Gujarati weddings—Indian catering, baraat rules, flight access, and host costs.",
  "/destinations/los-cabos-indian-wedding/": "Plan a Hindu or South Asian wedding in Los Cabos—compare resort buyouts, outdoor mandap spaces, Indian catering options, and total host budgets.",
  "/destinations/cancun-indian-wedding/": "Compare Cancún all-inclusive resorts for Gujarati and Hindu weddings—baraat permits, Jain/Indian catering rules, guest flights, and real host costs.",
  "/guest-logistics-gift-checklist/": "Plan airport transfers, welcome bags, room-block reminders, and multi-day event schedules for Indian destination weddings without guest confusion.",
  "/indian-destination-wedding-planner-mexico/": "Flat-fee Gujarati & Hindu wedding planning in Cancún & Riviera Maya from $4,000. Resort audits, Jain catering & outfit sourcing. Free 30-min call.",
  "/indian-destination-wedding-cost/": "See real total host costs for 3- to 4-day Indian destination weddings in Mexico and the Caribbean—venues, Indian catering, decor, and room blocks.",
  "/resorts/hyatt-inclusive-collection-indian-wedding/": "Dreams, Secrets & Hyatt South Asian weddings: $12,295 Dulha & Dulhan package (79 guests), 75 room-night minimum, mandap, baraat & catering rules.",
  "/resorts/moon-palace-cancun-indian-wedding/": "Real host costs, South Asian wedding packages, baraat routes, Indian/Jain catering protocols, and room-block terms at Moon Palace Cancún.",
  "/buy-bridal-lehenga-from-india-usa/": "Research a bridal lehenga from India with live video review, guided measurements, written approvals, and tracked delivery across the USA and Canada.",
  "/buy-indian-wedding-outfits-from-india/": "Coordinate Indian wedding outfits from India with vendor research, live video review, guided measurements, written approvals, and US/Canada delivery.",
  "/contact/": "Request a free 30-minute consultation for Gujarati or Hindu destination-wedding planning in Mexico, Jamaica, or Punta Cana — plus optional India sourcing.",
  "/costs/": "Real cost breakdowns, resort room-block minimums, outside-vendor fees, and India outfit customs rules for South Asian destination weddings in Mexico.",
  "/destination-decision-map/": "Use a free three-part planning map to clarify guest needs, multi-day celebration priorities, and your next destination decision across Mexico and Punta Cana.",
  "/destination-wedding-feasibility-plan/": "Turn your guest count, events, working budget, and resort quotes into a written destination-wedding action plan for Mexico, Jamaica, or Punta Cana.",
  "/destinations/": "Compare Cancún, Riviera Maya, Los Cabos, Jamaica, and Punta Cana for a multi-day Gujarati or Hindu destination wedding, room blocks, and Indian catering.",
  "/nri-gujarati-wedding-legal-requirements-mexico/": "Civil vs. religious Hindu wedding rules in Mexico: paperwork, witnesses, apostilles, timelines, and why most NRI couples sign legally at home first.",
  "/planning-tools/baraat-event-planner/": "Free multi-day Baraat, Haldi, Mehndi, Garba/Sangeet, Mandap ceremony, and reception logistics planner for Gujarati and Hindu destination weddings.",
  "/planning-tools/budget-tracker/": "Estimate your Indian destination-wedding budget using real published resort package rates and per-guest costs across Mexico, Jamaica, and Punta Cana.",
  "/planning-tools/guest-list/": "Calculate guest room nights, family-paid VIP suites, airport transfers, and welcome-bag costs for an Indian destination wedding in Mexico or the Caribbean.",
  "/planning-tools/": "Free wedding planning tools for Gujarati and South Asian weddings: checklist, guest list, budget tracker, vendor manager, vision boards, and event planners.",
  "/real-weddings/": "First-person accounts and honest lessons from three multi-day family Indian destination weddings in Mexico across Cancún, Costa Mujeres, and Riviera Maya.",
  "/resorts/": "Independent resort profiles for Gujarati and Hindu destination weddings in Cancún, Riviera Maya, Los Cabos, and Punta Cana — packages, kitchens, and venues.",
  "/resorts/lopesan-costa-bavaro-indian-wedding/": "Plan an Indian wedding at Lopesan Costa Bávaro in Punta Cana with published package tiers, multi-event venues, outside-catering rules, and room-block tips.",
}

export function resolveContextualImage(normalizedPath: string, explicitImage?: string): string {
  if (explicitImage) {
    return explicitImage.startsWith("http")
      ? explicitImage
      : `${SITE_URL}${explicitImage.startsWith("/") ? "" : "/"}${explicitImage}`
  }

  const p = normalizedPath.toLowerCase()
  if (p.includes("kanchipuram")) return `${SITE_URL}/images/sourcing/kanchipuram-saree.webp`
  if (p.includes("banarasi")) return `${SITE_URL}/images/kanchipuram-gold-tissue.jpg`
  if (p.includes("groomsmen")) return `${SITE_URL}/images/sourcing/groomsmen-lavender.webp`
  if (p.includes("sherwani") || p.includes("baraat-outfits")) return `${SITE_URL}/images/groom-hero.webp`
  if (p.includes("bridesmaid")) return `${SITE_URL}/images/services-bridesmaids.webp`
  if (p.includes("jewelry")) return `${SITE_URL}/images/services-jewelry-real.webp`
  if (p.includes("return-gifts") || p.includes("guest-logistics") || p.includes("welcome")) {
    return `${SITE_URL}/images/services-welcomebags.webp`
  }
  if (p.includes("shipping") || p.includes("customs") || p.includes("tariff") || p.includes("scam") || p.includes("measurement") || p.includes("ordering")) {
    return `${SITE_URL}/images/live-video-shopping-india.webp`
  }
  if (p.includes("lehenga") || p.includes("bridal") || p.includes("haldi") || p.includes("mehndi") || p.includes("sangeet") || p.includes("reception-outfits") || p.includes("outfits") || p.includes("shopping")) {
    return `${SITE_URL}/images/hero-lehenga.webp`
  }
  if (p.includes("/resorts/") || p.includes("/destinations/") || p.includes("/guides/") || p.includes("room-block") || p.includes("feasibility") || p.includes("proposal")) {
    return `${SITE_URL}/images/proof/family-wedding-mandap-couple.webp`
  }
  return DEFAULT_OG_IMAGE
}

export function formatSerpTitle(rawTitle: string, normalizedPath?: string): Metadata["title"] {
  const override = normalizedPath ? SERP_TITLE_OVERRIDES[normalizedPath] : undefined
  if (override && typeof override !== "string") return override

  const cleaned = (override ?? rawTitle)
    .replace(/\s*[|—–-]\s*CeremonyVerse\s*$/i, "")
    .replace(/\s+/g, " ")
    .trim()

  if (!cleaned) return SITE_NAME

  if (cleaned.length + BRAND_SUFFIX.length <= MAX_SERP_TITLE_LENGTH) {
    return cleaned
  }

  if (cleaned.length <= MAX_SERP_TITLE_LENGTH) {
    return { absolute: cleaned }
  }

  for (const sep of [" — ", " – ", " | ", ": "]) {
    const idx = cleaned.indexOf(sep)
    if (idx >= 28 && idx <= MAX_SERP_TITLE_LENGTH) {
      return { absolute: cleaned.slice(0, idx).trim() }
    }
  }

  const cut = cleaned.slice(0, MAX_SERP_TITLE_LENGTH + 1)
  const lastSpace = cut.lastIndexOf(" ")
  const trimmed = (lastSpace >= 30 ? cut.slice(0, lastSpace) : cleaned.slice(0, MAX_SERP_TITLE_LENGTH))
    .replace(/[,;:\-—–|&]+$/, "")
    .trim()
  return { absolute: trimmed }
}

export function formatSerpDescription(rawDesc: string, normalizedPath?: string): string {
  const source = (normalizedPath && SERP_DESCRIPTION_OVERRIDES[normalizedPath])
    ? SERP_DESCRIPTION_OVERRIDES[normalizedPath]
    : rawDesc
  const cleaned = source.replace(/\s+/g, " ").trim()
  if (cleaned.length <= MAX_SERP_DESCRIPTION_LENGTH) {
    return cleaned
  }

  const window = cleaned.slice(0, MAX_SERP_DESCRIPTION_LENGTH - 1)
  const sentenceEnd = Math.max(window.lastIndexOf(". "), window.lastIndexOf("; "))
  if (sentenceEnd >= 105) {
    return window.slice(0, sentenceEnd + 1).trim()
  }

  const clauseEnd = Math.max(window.lastIndexOf(", "), window.lastIndexOf(" — "), window.lastIndexOf(" – "))
  if (clauseEnd >= 115) {
    return `${window.slice(0, clauseEnd).trim()}.`
  }

  const lastSpace = window.lastIndexOf(" ")
  let base = (lastSpace >= 100 ? window.slice(0, lastSpace) : window)
    .replace(/[,;:\-—–|&]+$/, "")
    .trim()
  base = base
    .replace(/\b(and|or|with|for|to|in|of|by|from|at|on|into|across|including|between|through|without|beyond|the|a|an|is|are|vs\.?|when|that|which)\s*$/i, "")
    .replace(/[,;:\-—–|&]+$/, "")
    .trim()
  return base.endsWith(".") ? base : `${base}.`
}

// ───────────────────────────────────────────────────────────────────────────
// AUTHOR ENTITY — Mini (Bhamini)
// ───────────────────────────────────────────────────────────────────────────
// Google's Helpful Content System and E-E-A-T guidance explicitly weight
// *demonstrable human authorship with transparent expertise*. Every blog
// post on this site is authored by Mini in a first-person voice, and the
// authorship is asserted in (a) JSON-LD as a Person, (b) OG article:author,
// and (c) a visible byline linking to the founder page below.
//
// The same Person is referenced from Organization.founder so search engines
// can connect Mini's article authorship to her role at CeremonyVerse.
export const AUTHOR_NAME = "Mini"
export const AUTHOR_FULL_NAME = "Bhamini \"Mini\" Patel"
export const AUTHOR_PAGE_PATH = "/about/mini/"
export const AUTHOR_PAGE_URL = `${SITE_URL}${AUTHOR_PAGE_PATH}`
export const AUTHOR_BIO_URL = `${SITE_URL}/about/mini/`

// Topics Mini personally writes about, grounded in the live site's own
// service pages and the family-wedding background disclosed on /about/.
// Keep aligned with the founder page's visible "knowsAbout" list.
export const AUTHOR_KNOWS_ABOUT: string[] = [
  "Gujarati destination weddings",
  "Hindu destination weddings",
  "Indian destination weddings in Mexico",
  "Indian destination weddings in Jamaica",
  "Indian destination weddings in Punta Cana",
  "Indian wedding outfit sourcing from India",
  "Bridal lehenga remote sourcing for NRI brides",
  "US customs duties on Indian wedding textiles",
  "Resort proposal comparison for Indian weddings",
  "Multi-day Indian wedding ceremony logistics",
]

// Full schema.org Person object. Used as the default `author` on every
// BlogPosting schema and referenced from Organization.founder. The sameAs
// links are the founder's verifiable public profiles — Google uses these
// to confirm identity across the web.
export const AUTHOR_PERSON = {
  "@type": "Person",
  "@id": `${SITE_URL}/about/mini/#person`,
  name: AUTHOR_FULL_NAME,
  alternateName: [AUTHOR_NAME, "Mini Patel"],
  givenName: "Bhamini",
  familyName: "Patel",
  jobTitle: "Founder and Destination Wedding Concierge",
  description:
    "Bhamini (Mini) is the founder of CeremonyVerse. She writes about Gujarati and Hindu destination weddings in Mexico, Jamaica, and Punta Cana, and about remote India wedding-outfit sourcing for NRI families across the United States and Canada.",
  url: AUTHOR_PAGE_URL,
  image: `${SITE_URL}/images/proof/family-destination-baarat.webp`,
  email: SITE_EMAIL,
  worksFor: { "@id": `${SITE_URL}#organization` },
  knowsAbout: AUTHOR_KNOWS_ABOUT,
  sameAs: [
    "https://www.instagram.com/ceremonyverseweddings/",
    // YouTube channel — connects the founder's video entity to this profile
    // so Google and AI answer engines can attribute the channel to Mini.
    YOUTUBE_CHANNEL_URL,
    "https://wa.me/12153419990",
  ],
  address: {
    "@type": "PostalAddress",
    addressCountry: "US",
    addressRegion: "PA",
    addressLocality: "Newtown Township",
  },
}

// Standalone Person schema for use on the founder page itself (so the page
// is its own canonical AboutPage/ProfilePage entity).
export function buildPersonSchema(): object {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: AUTHOR_PERSON,
  }
}

function buildLogoImageObject(): object {
  return {
    "@type": "ImageObject",
    "@id": `${SITE_URL}#logo`,
    url: BRAND_LOGO_URL,
    contentUrl: BRAND_LOGO_URL,
    width: 512,
    height: 512,
    caption: "CeremonyVerse logo",
  }
}

// Founder entity, per the CeremonyVerse GEO/AEO blueprint: legal name
// "Bhamini", publicly displayed as "Mini". The site copy (home + about
// pages) already identifies "Mini" as founder; this makes the same fact
// machine-readable. Uses the same @id as AUTHOR_PERSON so article
// authorship and organization founder resolve to one entity.
//
// NOTE: Kept as a separate export for backward compatibility — older call
// sites import FOUNDER_ENTITY directly. AUTHOR_PERSON is the canonical
// reference and the two must stay in sync.
export const FOUNDER_ENTITY: Record<string, unknown> = AUTHOR_PERSON

// Topics the organization can credibly speak about, drawn from the live
// site's own service pages and guides. Used for the Organization knowsAbout
// property so answer engines can map entity expertise to page clusters.
export const ORGANIZATION_KNOWS_ABOUT: string[] = [
  "Gujarati destination weddings",
  "Hindu destination weddings in Mexico",
  "Jain and satvik resort catering confirmations",
  "open-flame Havan permits at all-inclusive resorts",
  "remote India wedding outfit sourcing and US customs",
  "Hindu destination weddings",
  "Indian destination weddings in Mexico",
  "Indian destination weddings in Jamaica",
  "Indian destination weddings in Punta Cana",
  "Wedding room blocks and resort proposal comparison",
  "Multi-day wedding event logistics",
  "India wedding-outfit sourcing",
  "Landed-cost planning for shipments from India to the United States and Canada",
]

type SchemaArea = {
  "@type": "Country" | "Place"
  name: string
}

const defaultSourcingAreas: SchemaArea[] = [
  { "@type": "Country", name: "United States" },
  { "@type": "Country", name: "Canada" },
]

function buildAreaServed(areaServed?: string | string[]): SchemaArea[] {
  const areaNames = areaServed
    ? Array.isArray(areaServed)
      ? areaServed
      : [areaServed]
    : defaultSourcingAreas.map((area) => area.name)

  return areaNames.map((name) => ({
    "@type": ["United States", "Canada", "Mexico", "Jamaica", "Dominican Republic"].includes(name)
      ? "Country"
      : "Place",
    name,
  }))
}

interface BuildMetadataOpts {
  path: string
  title: string
  description: string
  image?: string
  publishedTime?: string
  modifiedTime?: string
  authorName?: string
  keywords?: string | string[]
  alternates?: { languages?: Record<string, string> }
  noIndex?: boolean
  ogType?: "website" | "article" | "profile" | "video.other"
  /**
   * MP4 for og:video / og:video:type / og:video:secure_url. Platforms
   * that support it (Facebook, LinkedIn, Slack, iMessage, WhatsApp)
   * will play the video inline instead of showing a static thumbnail —
   * which is the difference between a preview and a click.
   */
  video?: {
    url: string
    type?: string
    width?: number
    height?: number
  }
}

export function canonicalUrl(path: string): string {
  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`
  return `${SITE_URL}${normalizedPath}`
}

export function buildMetadata(opts: BuildMetadataOpts): Metadata {
  const normalizedPath = opts.path === "/" ? "/" : opts.path.replace(/\/$/, "") + "/"
  const canonical = canonicalUrl(normalizedPath)
  const image = resolveContextualImage(normalizedPath, opts.image)
  const serpTitle = formatSerpTitle(opts.title, normalizedPath)
  const serpDescription = formatSerpDescription(opts.description, normalizedPath)
  const ogType = opts.ogType ?? (opts.publishedTime ? "article" : "website")
  const videoUrl = opts.video
    ? opts.video.url.startsWith("http")
      ? opts.video.url
      : `${SITE_URL}${opts.video.url.startsWith("/") ? "" : "/"}${opts.video.url}`
    : undefined

  return {
    title: serpTitle,
    description: serpDescription,
    ...(opts.keywords ? { keywords: opts.keywords } : {}),
    alternates: {
      canonical,
      ...(opts.alternates?.languages ? { languages: opts.alternates.languages } : {}),
    },
    openGraph: {
      title: opts.title,
      description: serpDescription,
      url: canonical,
      siteName: SITE_NAME,
      locale: "en_US",
      type: ogType,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: opts.title,
        },
      ],
      ...(videoUrl
        ? {
            videos: [
              {
                url: videoUrl,
                type: opts.video?.type ?? "video/mp4",
                width: opts.video?.width ?? 1080,
                height: opts.video?.height ?? 1920,
              },
            ],
          }
        : {}),
      ...(ogType === "article" && opts.publishedTime
        ? {
            publishedTime: opts.publishedTime,
            modifiedTime: opts.modifiedTime ?? opts.publishedTime,
            authors: [AUTHOR_PAGE_URL],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: serpDescription,
      images: [image],
    },
    ...(opts.noIndex ? { robots: { index: false, follow: false } } : {}),
  }
}

export function JsonLd({ id, data }: { id: string; data: object | object[] }): React.JSX.Element {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}

export function buildBreadcrumb(crumbs: { name: string; url: string }[]): object {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      ...crumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: crumb.name,
        item: crumb.url.startsWith("http") ? crumb.url : `${SITE_URL}${crumb.url}`,
      })),
    ],
  }
}

/**
 * VideoObject schema for a published short-form reel.
 *
 * Search engines and AI answer engines increasingly read video metadata to
 * decide whether a page answers a question. Each reel gets its own
 * VideoObject with a real thumbnail, duration, upload date and a
 * transcript-style description, so the reel can be surfaced as the answer
 * to the phrase it targets — not just as a link.
 *
 * `contentUrl` points at the MP4 on this site; `embedUrl` points at the
 * reel's own permalink on the site so a player can be rendered without a
 * third-party iframe.
 */
export function buildVideoSchema(opts: {
  name: string
  description: string
  thumbnailPath: string
  contentPath: string
  url: string
  durationSeconds: number
  uploadDate: string
  keywords?: string
  /** True for clips that are specifically about a place. */
  isLiveStream?: boolean
}): object {
  const url = opts.url.startsWith("http") ? opts.url : `${SITE_URL}${opts.url}`
  const thumbnail = opts.thumbnailPath.startsWith("http")
    ? opts.thumbnailPath
    : `${SITE_URL}${opts.thumbnailPath}`
  const contentUrl = opts.contentPath.startsWith("http")
    ? opts.contentPath
    : `${SITE_URL}${opts.contentPath}`

  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: opts.name,
    description: opts.description,
    thumbnailUrl: [thumbnail],
    uploadDate: opts.uploadDate,
    duration: `PT${Math.round(opts.durationSeconds)}S`,
    contentUrl,
    embedUrl: url,
    url,
    // Mini is the on-camera voice in every reel. Reusing the same Person
    // entity that signs every article keeps the authorship graph consistent.
    author: AUTHOR_PERSON,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: buildLogoImageObject(),
    },
    ...(opts.keywords ? { keywords: opts.keywords } : {}),
  }
}

/**
 * ItemList of VideoObjects, for the reel hub page.
 */
export function buildVideoListSchema(opts: {
  name: string
  description: string
  url: string
  items: ReturnType<typeof buildVideoSchema>[]
}): object {
  const url = opts.url.startsWith("http") ? opts.url : `${SITE_URL}${opts.url}`
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: opts.name,
    description: opts.description,
    url,
    numberOfItems: opts.items.length,
    itemListElement: opts.items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: item,
    })),
  }
}

export function buildBlogPosting(opts: {
  headline: string
  description: string
  url: string
  image?: string
  datePublished: string
  dateModified?: string
  authorName?: string
  keywords?: string[]
}): object {  const url = opts.url.startsWith("http") ? opts.url : `${SITE_URL}${opts.url}`
  const urlPath = url.replace(SITE_URL, "") || "/"
  const image = resolveContextualImage(urlPath, opts.image)

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: opts.headline,
    description: opts.description,
    url,
    image,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    // E-E-A-T: authorship is asserted as a real Person (Mini), not as the
    // organization. The Person entity is shared with Organization.founder
    // so Google can connect article authorship to her role at CeremonyVerse.
    author: AUTHOR_PERSON,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: buildLogoImageObject(),
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    ...(opts.keywords ? { keywords: opts.keywords.join(", ") } : {}),
  }
}

export function buildServiceSchema(opts: {
  name: string
  description: string
  url: string
  image?: string
  category?: string
  offers?: {
    name: string
    price: number
    description?: string
    url?: string
    isStartingPrice?: boolean
  }[]
  areaServed?: string | string[]
}): object {
  const url = opts.url.startsWith("http") ? opts.url : `${SITE_URL}${opts.url}`
  const urlPath = url.replace(SITE_URL, "") || "/"
  const image = resolveContextualImage(urlPath, opts.image)
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url,
    image,
    // Pure @id reference to the global ProfessionalService node (#business)
    // emitted by the root layout — avoids declaring a second, conflicting
    // node with the same @id.
    provider: { "@id": `${SITE_URL}#business` },
    areaServed: buildAreaServed(opts.areaServed),
    serviceType: opts.category ?? "Wedding Services",
    ...(opts.offers?.length
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: opts.name,
            itemListElement: opts.offers.map((offer) => {
              const offerUrl = offer.url
                ? offer.url.startsWith("http")
                  ? offer.url
                  : `${SITE_URL}${offer.url}`
                : undefined
              return {
                "@type": "Offer",
                ...(offerUrl ? { url: offerUrl } : {}),
                itemOffered: {
                  "@type": "Service",
                  name: offer.name,
                  description: offer.description ?? "",
                  ...(offerUrl ? { url: offerUrl } : {}),
                },
                price: String(offer.price),
                priceCurrency: "USD",
                ...(offer.isStartingPrice
                  ? {
                      priceSpecification: {
                        "@type": "PriceSpecification",
                        minPrice: offer.price,
                        priceCurrency: "USD",
                      },
                    }
                  : {}),
              }
            }),
          },
        }
      : {}),
  }
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]): object {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }
}

export function buildHowToSchema(opts: {
  name: string
  description: string
  url: string
  steps: { name: string; text: string }[]
  totalTime?: string
}): object {
  const url = opts.url.startsWith("http") ? opts.url : `${SITE_URL}${opts.url}`
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: opts.name,
    description: opts.description,
    url,
    ...(opts.totalTime ? { totalTime: opts.totalTime } : {}),
    step: opts.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  }
}

// Global business entity, injected into the landing page <head> via the root
// layout. @type is ProfessionalService — a schema.org subtype of LocalBusiness
// — so it receives full LocalBusiness rich-result treatment while accurately
// describing a planning consultancy. The @id (`#business`) is the canonical
// node that buildServiceSchema() references as `provider`.
export function buildLocalBusinessSchema(): object {
  return {
    "@context": "https://schema.org",
    ...agencyFields(),
    "@id": `${SITE_URL}#business`,
    alternateName: SITE_NAME,
    url: SITE_URL,
    image: DEFAULT_OG_IMAGE,
    logo: buildLogoImageObject(),
    telephone: SITE_PHONE,
    email: SITE_EMAIL,
    founder: FOUNDER_ENTITY,
    address: {
      "@type": "PostalAddress",
      addressCountry: "US",
      addressRegion: "PA",
      addressLocality: "Newtown Township",
    },
    areaServed: buildAreaServed([
      "United States",
      "Canada",
      "Mexico",
      "Jamaica",
      "Punta Cana, Dominican Republic",
    ]),
    knowsAbout: ORGANIZATION_KNOWS_ABOUT,
    priceRange: "$150 - $8,000+ USD",
    sameAs: [
      "https://wa.me/12153419990",
      "https://www.instagram.com/ceremonyverseweddings/",
      // YouTube channel — binds the channel entity to the business so the
      // channel inherits this domain's topical authority.
      YOUTUBE_CHANNEL_URL,
      // Booking portal — apex-canonical. Declaring it in sameAs tells crawlers
      // and AI scrapers that both domains are one business identity.
      "https://ceremonyversetravel.com",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Destination Planning and India Outfit Sourcing Services",
      itemListElement: [
        {
          "@type": "Offer",
          priceCurrency: "USD",
          price: "0.00",
          itemOffered: {
            "@type": "Service",
            name: "Free 30-Minute Consultation",
            url: `${SITE_URL}/schedule/`,
          },
        },
        {
          "@type": "Offer",
          url: `${SITE_URL}${destinationFeasibilityPlan.href}`,
          price: String(destinationFeasibilityPlan.price),
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          seller: { "@id": `${SITE_URL}#business` },
          itemOffered: {
            "@type": "Service",
            name: destinationFeasibilityPlan.name,
            description: destinationFeasibilityPlan.description,
            url: `${SITE_URL}${destinationFeasibilityPlan.href}`,
          },
        },
        ...mexicoPackages
          .filter((service) => service.numericPrice !== undefined)
          .map((service) => ({
            "@type": "Offer",
            url: `${SITE_URL}/pricing/`,
            price: String(service.numericPrice),
            priceCurrency: "USD",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: service.numericPrice,
              priceCurrency: "USD",
            },
            availability: "https://schema.org/InStock",
            seller: { "@id": `${SITE_URL}#business` },
            itemOffered: {
              "@type": "Service",
              name: service.name,
              description: service.description,
              url: `${SITE_URL}/destination-wedding-planning/`,
            },
          })),
        {
          "@type": "Offer",
          url: `${SITE_URL}/pricing/#india-sourcing`,
          price: "150",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          seller: { "@id": `${SITE_URL}#business` },
          itemOffered: {
            "@type": "Service",
            name: "Groom Outfit Sourcing",
            description:
              "One groom outfit sourcing from India with live video review, measurements, approvals, and delivery coordination. Outfit cost, stitching, and shipping are client responsibility.",
            url: `${SITE_URL}/buy-indian-wedding-outfits-from-india/`,
          },
        },
        {
          "@type": "Offer",
          url: `${SITE_URL}/pricing/#india-sourcing`,
          price: "200",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          seller: { "@id": `${SITE_URL}#business` },
          itemOffered: {
            "@type": "Service",
            name: "Bridal Lehenga Sourcing",
            description:
              "One bridal lehenga sourcing from India with free jewelry recommendations, live video review, measurements, approvals, and delivery coordination. Lehenga cost, stitching, and shipping are client responsibility.",
            url: `${SITE_URL}/buy-indian-wedding-outfits-from-india/`,
          },
        },
        {
          "@type": "Offer",
          url: `${SITE_URL}/pricing/#india-sourcing`,
          price: "799",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          seller: { "@id": `${SITE_URL}#business` },
          itemOffered: {
            "@type": "Service",
            name: "Guided Family Sourcing",
            description:
              "India wedding-outfit sourcing for bride, groom, parents, and two siblings with live video review, measurements, approvals, and delivery coordination.",
            url: `${SITE_URL}/buy-indian-wedding-outfits-from-india/`,
          },
        },
        {
          "@type": "Offer",
          url: `${SITE_URL}/pricing/#india-sourcing`,
          price: "2499",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          seller: { "@id": `${SITE_URL}#business` },
          itemOffered: {
            "@type": "Service",
            name: "Full Bridal Concierge",
            description:
              "End-to-end outfit sourcing and coordination for bride, groom, bridal party, and family for three events.",
            url: `${SITE_URL}/buy-indian-wedding-outfits-from-india/`,
          },
        },
      ],
    },
  }
}

// Retained for page-level use only. It is not injected globally.
export function buildGlobalFaqSchema(): object {
  return buildFaqSchema([
    {
      question: "What does CeremonyVerse do?",
      answer:
        "CeremonyVerse provides Gujarati and Hindu destination-wedding planning across Mexico, Jamaica, and Punta Cana for U.S. and Canadian families, with optional paid India wedding-outfit sourcing.",
    },
    {
      question: "Is the first consultation free?",
      answer:
        "Yes. The first 30-minute consultation is free and requires no payment or contract. Any $300 feasibility plan, planning package, or sourcing service is presented separately in writing.",
    },
    {
      question: "How much does India wedding-outfit sourcing cost?",
      answer:
        "Published India sourcing service fees are $150 for Groom Outfit Sourcing, $200 for Bridal Lehenga Sourcing, $799 for Guided Family Sourcing, and $2,499 for Full Bridal Concierge. Products, shipping, customs, taxes, brokerage, and alterations are separate unless expressly included in signed terms.",
    },
    {
      question: "Who handles rooms, flights, and airport transfers?",
      answer:
        "The applicable resort or qualified travel and transfer provider controls its own contracts, bookings, payments, availability, and service terms. CeremonyVerse organizes only the responsibilities included in its signed planning scope.",
    },
  ])
}

export function buildOrganizationSchema(): object {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: buildLogoImageObject(),
    image: DEFAULT_OG_IMAGE,
    description:
      "CeremonyVerse is a U.S.-based Gujarati and Hindu destination-wedding planning service focused on Mexico, Jamaica, and Punta Cana, with optional India wedding-outfit sourcing for families across the United States and Canada.",
    telephone: SITE_PHONE,
    email: SITE_EMAIL,
    founder: FOUNDER_ENTITY,
    knowsAbout: ORGANIZATION_KNOWS_ABOUT,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: SITE_PHONE,
        email: SITE_EMAIL,
        contactType: "customer service",
        areaServed: ["United States", "Canada"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "US",
      addressRegion: "PA",
      addressLocality: "Newtown Township",
    },
    sameAs: [
      "https://wa.me/12153419990",
      "https://www.instagram.com/ceremonyverseweddings/",
      // YouTube channel — same business identity; also the referral path that
      // sends this domain's authority to the channel.
      YOUTUBE_CHANNEL_URL,
      // Booking portal — apex-canonical, same business identity as the main site.
      "https://ceremonyversetravel.com",
    ],
  }
}

export function buildWebSiteSchema(): object {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description:
      "Gujarati and Hindu destination-wedding planning across Mexico, Jamaica, and Punta Cana, with optional India wedding-outfit sourcing for families across the United States and Canada.",
    publisher: {
      "@id": `${SITE_URL}#organization`,
    },
    inLanguage: "en-US",
  }
}

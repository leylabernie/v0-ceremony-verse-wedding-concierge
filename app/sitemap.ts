import { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/seo"
import { REELS } from "@/lib/reels"
import { venuePlanningGuides } from "@/lib/venue-planning-guides"

const baseUrl = SITE_URL

type Frequency = "weekly" | "monthly" | "yearly"
type Entry = { path: string; changeFrequency: Frequency; priority: number; lastModified?: Date }

const pages: Entry[] = [
  { path: "/destination-wedding-planning/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/blog/honeymoon-after-destination-wedding-stay-or-switch-resorts/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-11-10T09:00:00-05:00") },
  { path: "/blog/room-to-mandap-wedding-guest-route/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-11-09T12:00:00-05:00") },
  { path: "/south-asian-destination-wedding-planning-new-york/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-10-10T12:00:00-04:00") },
  { path: "/groomsmen-outfit-coordination-new-jersey/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-10-10T12:00:00-04:00") },
  { path: "/gujarati-destination-wedding-planning-toronto/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-10-10T12:00:00-04:00") },

  { path: "/guest-logistics-gift-checklist/", changeFrequency: "monthly", priority: 0.85, lastModified: new Date("2026-10-10T12:00:00-04:00") },
  { path: "/nri-gujarati-wedding-planning-guide/", changeFrequency: "weekly", priority: 1, lastModified: new Date("2026-09-16T12:00:00Z") },
  { path: "/nri-gujarati-wedding-timeline-12-months/", changeFrequency: "monthly", priority: 0.95, lastModified: new Date("2026-09-16T12:00:00Z") },
  { path: "/nri-gujarati-wedding-rituals-explained/", changeFrequency: "monthly", priority: 0.95, lastModified: new Date("2026-09-16T12:00:00Z") },
  { path: "/nri-gujarati-wedding-vendor-questions/", changeFrequency: "monthly", priority: 0.9, lastModified: new Date("2026-09-16T12:00:00Z") },
  { path: "/nri-gujarati-wedding-legal-requirements-mexico/", changeFrequency: "monthly", priority: 0.9, lastModified: new Date("2026-09-16T12:00:00Z") },
  { path: "/nri-gujarati-parents-guide-destination-wedding/", changeFrequency: "monthly", priority: 0.9, lastModified: new Date("2026-09-16T12:00:00Z") },
  { path: "/nri-gujarati-wedding-guest-etiquette/", changeFrequency: "monthly", priority: 0.9, lastModified: new Date("2026-09-16T12:00:00Z") },
  { path: "/blog/author/mini/", changeFrequency: "weekly", priority: 0.75, lastModified: new Date("2026-09-16T12:00:00Z") },
  { path: "/blog/south-asian-destination-wedding-guide/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-09-17T09:00:00-04:00") },
  { path: "/planning-tools/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-09-17T09:00:00-04:00") },
  { path: "/resort-contract-checklist/", changeFrequency: "monthly", priority: 0.9, lastModified: new Date("2026-12-27T12:00:00Z") },
  { path: "/planning-tools/baraat-event-planner/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-09-17T09:00:00-04:00") },
  { path: "/planning-tools/catering-deadline-tracker/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-09-17T09:00:00-04:00") },
  { path: "/planning-tools/strategy-matcher/", changeFrequency: "monthly", priority: 0.9, lastModified: new Date("2026-09-17T09:00:00-04:00") },
  { path: "/about/mini/", changeFrequency: "monthly", priority: 0.85, lastModified: new Date("2026-09-16T12:00:00Z") },
  { path: "/planning-tools/ceremony-timeline/", changeFrequency: "monthly", priority: 0.85, lastModified: new Date("2026-09-14T15:30:00Z") },
  { path: "/blog/indian-destination-wedding-puerto-vallarta/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/schedule/", changeFrequency: "weekly", priority: 1 },
  { path: "/pricing/", changeFrequency: "monthly", priority: 0.9, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/destination-wedding-feasibility-plan/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/destinations/", changeFrequency: "monthly", priority: 0.95 },
  { path: "/destinations/cancun-indian-wedding/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/destinations/riviera-maya-indian-wedding/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/destinations/los-cabos-indian-wedding/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/destinations/jamaica-indian-wedding/", changeFrequency: "monthly", priority: 0.9, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/destinations/punta-cana-indian-wedding/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/resorts/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/resorts/hard-rock-cancun-vs-generations-riviera-maya/", changeFrequency: "monthly", priority: 0.85, lastModified: new Date("2026-12-27T12:00:00Z") },
  { path: "/resorts/moon-palace-cancun-indian-wedding/", changeFrequency: "monthly", priority: 0.85 },
  { path: "/resorts/lopesan-costa-bavaro-indian-wedding/", changeFrequency: "monthly", priority: 0.85 },
  { path: "/resorts/hard-rock-riviera-maya-indian-wedding/", changeFrequency: "monthly", priority: 0.85 },
  { path: "/resorts/hyatt-inclusive-collection-indian-wedding/", changeFrequency: "monthly", priority: 0.85 },
  { path: "/indian-destination-wedding-cost/", changeFrequency: "monthly", priority: 0.9, lastModified: new Date("2026-12-22T00:00:00Z") },
  { path: "/indian-wedding-room-block-mexico/", changeFrequency: "monthly", priority: 0.85 },
  { path: "/lehenga-for-destination-wedding-mexico/", changeFrequency: "monthly", priority: 0.85 },
  { path: "/about/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/how-it-works/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-08-21T17:00:00-04:00") },
  { path: "/contact/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/free-guides/", changeFrequency: "weekly", priority: 0.8 },
  { path: "/before-signing-indian-wedding-resort-proposal/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/planning-tools/wedding-checklist/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/planning-tools/guest-list/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/planning-tools/budget-tracker/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/planning-tools/vendor-manager/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/planning-tools/vision-boards/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/planning-tools/family-responsibility-map/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/destination-decision-map/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blog/indian-destination-wedding-mexico-complete-guide/", changeFrequency: "monthly", priority: 0.85, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/blog/", changeFrequency: "weekly", priority: 0.8 },
  { path: "/blog/how-to-buy-bridal-lehenga-from-india-usa/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/blog/how-to-buy-sherwani-from-india-usa/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/blog/south-indian-christian-wedding-outfit-guide/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-08-15T12:00:00Z") },
  { path: "/wedding-accessories-and-ceremony-items-from-india/", changeFrequency: "monthly", priority: 0.75 },
  { path: "/real-weddings/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/indian-bridal-wear-new-york-new-jersey/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/buy-indian-wedding-outfits-from-india/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/indian-wedding-shopping-canada/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/banarasi-silk-sarees-usa/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/bridesmaid-and-family-outfits-from-india/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/indian-destination-wedding-planner-mexico/", changeFrequency: "monthly", priority: 0.95, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/gujarati-destination-wedding-mexico/", changeFrequency: "monthly", priority: 0.95 },
  { path: "/haldi-outfits-usa/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/reception-outfits-usa/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/mehndi-outfits-usa/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/sangeet-outfits-usa/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/baraat-outfits-usa/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/indian-wedding-guest-outfits-usa/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/indian-wedding-shopping-texas/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/indian-wedding-shopping-california/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/indian-wedding-shopping-new-york/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/indian-wedding-shopping-new-jersey/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/indian-wedding-shopping-philadelphia/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/indian-wedding-shopping-massachusetts/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/indian-wedding-shopping-georgia/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/indian-wedding-shopping-florida/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/indian-wedding-shopping-washington-dc/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/indian-wedding-shopping-illinois/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/vendors/", changeFrequency: "monthly", priority: 0.6, lastModified: new Date("2026-09-08T12:00:00-04:00") },
  { path: "/blog/hard-rock-cancun-vs-generations-riviera-maya-gujarati-wedding/", changeFrequency: "monthly", priority: 0.85, lastModified: new Date("2026-12-27T12:00:00Z") },
  { path: "/blog/hidden-resort-fees-4-day-indian-wedding-cancun/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/blog/cancun-indian-wedding-hidden-fees-av-decor-vendor-passes/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-12-20T00:00:00Z") },
  { path: "/blog/jain-satvik-indian-wedding-food-mexico-resorts-checklist/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-12-22T00:00:00Z") },
  { path: "/blog/indian-wedding-catering-mexico-all-inclusive-resorts/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-12-07T12:00:00-05:00") },
  { path: "/blog/indian-destination-wedding-resort-proposal-traps/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-12-09T12:00:00-05:00") },
  { path: "/blog/indian-destination-wedding-mexico-cost-breakdown/", changeFrequency: "monthly", priority: 0.85, lastModified: new Date("2026-12-11T12:00:00Z") },
  { path: "/blog/indian-bridal-lehenga-sourcing-sizing-customs-guide/", changeFrequency: "monthly", priority: 0.85, lastModified: new Date("2026-12-11T12:00:00Z") },
  { path: "/blog/punta-cana-vs-cancun-indian-destination-wedding/", changeFrequency: "monthly", priority: 0.85, lastModified: new Date("2026-12-11T12:00:00Z") },
  { path: "/blog/mexico-or-punta-cana-indian-destination-wedding/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-08-21T10:37:00-04:00") },
  { path: "/blog/ordering-indian-wedding-outfits-usa-canada/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blog/how-to-take-lehenga-measurements-at-home/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/blog/mexico-wedding-wardrobe-sourcing-from-india/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/blog/how-to-choose-indian-wedding-jewelry-usa/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/blog/how-to-buy-authentic-kanchipuram-silk-sarees-online-usa/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/blog/custom-sherwani-sizing-guide-india-usa/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/blog/indian-wedding-return-gifts-bulk-usa/", changeFrequency: "monthly", priority: 0.8, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/blog/indian-wedding-outfit-scams-nri-brides/", changeFrequency: "monthly", priority: 0.7, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/blog/indian-wedding-outfit-checklist-every-ceremony/", changeFrequency: "monthly", priority: 0.7, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/blog/how-much-does-bridal-lehenga-cost-india-2026/", changeFrequency: "monthly", priority: 0.7, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/blog/how-to-coordinate-bridesmaid-lehengas-india-usa/", changeFrequency: "monthly", priority: 0.7, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/blog/shipping-indian-wedding-outfits-usa-customs-duties/", changeFrequency: "monthly", priority: 0.7, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/blog/when-to-order-indian-wedding-outfits-nri-bride/", changeFrequency: "monthly", priority: 0.7, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/blog/nri-bride-lehenga-sourcing-new-jersey-story/", changeFrequency: "monthly", priority: 0.7, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/blog/nri-wedding-planning-timeline/", changeFrequency: "monthly", priority: 0.6, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/blog/gujarati-wedding-outfit-guide/", changeFrequency: "monthly", priority: 0.6, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/blog/us-tariffs-indian-wedding-outfits-2026/", changeFrequency: "monthly", priority: 0.6, lastModified: new Date("2026-09-13T12:00:00Z") },
  { path: "/portal/", changeFrequency: "weekly", priority: 0.85, lastModified: new Date("2026-12-09T12:00:00-05:00") },
  { path: "/faq/", changeFrequency: "monthly", priority: 0.6 },
  { path: "/privacy/", changeFrequency: "yearly", priority: 0.4 },

  // Reel library. Each reel is a short-form answer to one planning
  // question and links to the matching tool or guide, so the reels and
  // the evergreen pages reinforce each other in search.
  { path: "/reels/", changeFrequency: "weekly", priority: 0.85, lastModified: new Date("2026-12-26T12:00:00Z") },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = pages.map(({ path, ...entry }) => ({
    url: `${baseUrl}${path}`,
    ...entry,
  }))

  // Index new venue guides unless their content lives in a resort profile.
  const guideLastModified = new Date("2026-09-14T15:30:00Z")
  const dynamicEntries: MetadataRoute.Sitemap = venuePlanningGuides.filter((guide) => !guide.consolidated).map((guide) => ({
    url: `${baseUrl}/guides/${guide.slug}/`,
    changeFrequency: "monthly" as const,
    priority: 0.85,
    lastModified: guideLastModified,
  }))

  // One sitemap entry per reel permalink. The reels are published video on
  // Instagram, TikTok and YouTube Shorts; these are their owned, indexable
  // equivalents, and each carries a VideoObject schema.
  const reelEntries: MetadataRoute.Sitemap = REELS.map((reel) => ({
    url: `${baseUrl}/reels/${reel.slug}/`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
    lastModified: new Date("2026-12-26T12:00:00Z"),
  }))

  return [...staticEntries, ...dynamicEntries, ...reelEntries]
}

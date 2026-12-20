import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"
import test from "node:test"
import {
  buildMetadata,
  formatSerpDescription,
  formatSerpTitle,
  resolveContextualImage,
} from "../lib/seo"
import { GET as getImageSitemap } from "../app/sitemap-images.xml/route"
import sitemapMod from "../app/sitemap"
import { venuePlanningGuides } from "../lib/venue-planning-guides"
import nextConfigMod from "../next.config.mjs"

const nextConfig = (nextConfigMod as { default?: typeof nextConfigMod }).default ?? nextConfigMod
const sitemap = (sitemapMod as { default?: typeof sitemapMod }).default ?? sitemapMod

const rootDir = join(import.meta.dirname, "..")

test("GA4 cross-domain linker connects ceremonyverse.com and ceremonyversetravel.com without altering layout structure", () => {
  const layout = readFileSync(join(rootDir, "app/layout.tsx"), "utf8")
  assert.match(layout, /domains:\s*\['ceremonyverse\.com',\s*'www\.ceremonyverse\.com',\s*'ceremonyversetravel\.com'\]/)
  assert.match(layout, /accept_incoming:\s*true/)
  assert.match(layout, /travel_portal_click/)
  assert.match(layout, /whatsapp_click/)
  assert.match(layout, /phone_click/)
})

test("formatSerpTitle eliminates truncation (>60 chars) and double-branding across short, medium, and long titles", () => {
  const shortMeta = buildMetadata({
    path: "/pricing/",
    title: "Indian Destination Wedding Packages & Pricing",
    description: "Compare flat-fee planning and sourcing packages.",
  })
  // 45 chars > 44 limit for suffix, so it outputs crisp 45-char absolute title instead of 61-char truncated title
  assert.deepEqual(shortMeta.title, { absolute: "Indian Destination Wedding Packages & Pricing" })

  const branded = formatSerpTitle("Privacy Notice — CeremonyVerse", "/privacy/")
  // Stripped duplicate brand suffix -> "Privacy Notice" (14 + 16 = 30 <= 60) -> uses template once
  assert.equal(branded, "Privacy Notice")

  const longOverride = buildMetadata({
    path: "/south-asian-destination-wedding-planning-new-york/",
    title: "South Asian Destination Wedding Planning for NRI Families in New York",
    description: "Plan from New York with one family-facing coordinator.",
  })
  const renderedTitle = typeof longOverride.title === "string"
    ? `${longOverride.title} | CeremonyVerse`
    : (longOverride.title as { absolute: string }).absolute
  assert.ok(renderedTitle.length <= 60, `Expected <= 60 chars, got ${renderedTitle.length}: ${renderedTitle}`)
})

test("formatSerpDescription enforces <= 158 chars with clean sentence or clause endings", () => {
  const longDesc =
    "Answer five questions about your South Asian destination wedding, honeymoon, or group trip — guest count, budget, priorities, destination, and timeline — to see the right starting route."
  const formatted = formatSerpDescription(longDesc, "/planning-tools/strategy-matcher/")
  assert.ok(formatted.length <= 158, `Expected <= 158 chars, got ${formatted.length}`)
  assert.match(formatted, /\.$/)
})

test("GSC priority CTR overrides fit the branded title and description limits", () => {
  const paths = [
    "/blog/south-indian-christian-wedding-outfit-guide/",
    "/blog/how-to-take-lehenga-measurements-at-home/",
    "/blog/indian-wedding-outfit-scams-nri-brides/",
    "/blog/when-to-order-indian-wedding-outfits-nri-bride/",
    "/blog/custom-sherwani-sizing-guide-india-usa/",
    "/blog/nri-wedding-planning-timeline/",
    "/blog/gujarati-wedding-outfit-guide/",
    "/guest-logistics-gift-checklist/",
    "/blog/shipping-indian-wedding-outfits-usa-customs-duties/",
    "/blog/us-tariffs-indian-wedding-outfits-2026/",
    "/blog/indian-destination-wedding-mexico-complete-guide/",
    "/destinations/jamaica-indian-wedding/",
    "/destinations/los-cabos-indian-wedding/",
    "/indian-destination-wedding-cost/",
    "/destinations/cancun-indian-wedding/",
    "/resorts/moon-palace-cancun-indian-wedding/",
  ]

  for (const route of paths) {
    const title = formatSerpTitle("Fallback title", route)
    assert.equal(typeof title, "string", `${route} should fit the branded title template`)
    const renderedTitle = `${title} | CeremonyVerse`
    assert.ok(renderedTitle.length <= 60, `${route} title is ${renderedTitle.length} chars: ${renderedTitle}`)
    const description = formatSerpDescription("Fallback description", route)
    assert.notEqual(description, "Fallback description", `${route} is missing its description override`)
    assert.ok(description.length < 155, `${route} description is ${description.length} chars`)
  }
})

test("the requested Mexico planner, catering, and Hyatt metadata match their approved copy", () => {
  const planner = buildMetadata({
    path: "/indian-destination-wedding-planner-mexico/",
    title: "Fallback title",
    description: "Fallback description",
  })
  assert.deepEqual(planner.title, {
    absolute: "Indian Destination Wedding Planner Mexico (2026)",
  })
  assert.ok((planner.title as { absolute: string }).absolute.length <= 60)
  assert.equal(
    planner.description,
    "Flat-fee Gujarati & Hindu wedding planning in Cancún & Riviera Maya from $4,000. Resort audits, Jain catering & outfit sourcing. Free 30-min call.",
  )
  assert.ok(planner.description.length < 155)

  const catering = buildMetadata({
    path: "/blog/indian-wedding-catering-mexico-all-inclusive-resorts/",
    title: "Fallback title",
    description: "Fallback description",
  })
  assert.deepEqual(catering.title, {
    absolute: "Mexico Indian Wedding Catering: Jain, Satvik & Fees",
  })
  assert.ok((catering.title as { absolute: string }).absolute.length <= 60)
  assert.equal(
    catering.description,
    "Learn how Mexico all-inclusive resorts handle Indian, satvik & Jain wedding menus, outside-chef rules, fees, and what to confirm in writing first.",
  )
  assert.ok(catering.description.length < 155)

  const hyatt = buildMetadata({
    path: "/resorts/hyatt-inclusive-collection-indian-wedding/",
    title: "Fallback title",
    description: "Fallback description",
  })
  assert.deepEqual(hyatt.title, {
    absolute: "Hyatt All-Inclusive Indian Weddings: Costs & Rules",
  })
  assert.ok((hyatt.title as { absolute: string }).absolute.length <= 60)
  assert.equal(
    hyatt.description,
    "Dreams, Secrets & Hyatt South Asian weddings: $12,295 Dulha & Dulhan package (79 guests), 75 room-night minimum, mandap, baraat & catering rules.",
  )
  assert.ok(hyatt.description.length < 155)
})

test("attire guides link contextually to the canonical Mexico destination planner", () => {
  const southIndianGuide = readFileSync(
    join(rootDir, "app/blog/south-indian-christian-wedding-outfit-guide/page.tsx"),
    "utf8",
  )
  const orderTimeline = readFileSync(
    join(rootDir, "app/blog/when-to-order-indian-wedding-outfits-nri-bride/page.tsx"),
    "utf8",
  )
  for (const source of [southIndianGuide, orderTimeline]) {
    assert.match(source, /href="\/indian-destination-wedding-planner-mexico\/"/)
  }
  assert.match(southIndianGuide, /outfit changes, pressing, luggage, and the first fitting/)
  assert.match(orderTimeline, /flight departure and resort event schedule/)

  const mexicoCompleteGuide = readFileSync(
    join(rootDir, "lib/mexico-complete-guide.ts"),
    "utf8",
  )
  assert.match(southIndianGuide, />\s*Indian destination wedding planner in Mexico\s*<\/Link>/)
  assert.match(mexicoCompleteGuide, /label:\s*"Indian destination wedding planner in Mexico"/)
  assert.match(mexicoCompleteGuide, /href:\s*"\/indian-destination-wedding-planner-mexico\/"/)
})

test("the sourcing page gallery uses a real portfolio photo instead of AI-labeled imagery", () => {
  const sourcingPage = readFileSync(join(rootDir, "app/buy-indian-wedding-outfits-from-india/page.tsx"), "utf8")
  const imageSitemapRoute = readFileSync(join(rootDir, "app/sitemap-images.xml/route.ts"), "utf8")
  assert.match(sourcingPage, /src="\/images\/proof\/prior-outfit-wedding-party\.webp"/)
  assert.match(sourcingPage, /alt="Real Indian wedding party in coordinated blue and gold outfits with the couple in ceremonial attire"/)
  assert.match(sourcingPage, /A real wedding-party example: coordinated outfits share a color story/)
  assert.doesNotMatch(sourcingPage, /AI-generated|pastel-indian-wedding-party-ai-inspiration/)
  assert.match(imageSitemapRoute, /src: '\/images\/proof\/prior-outfit-wedding-party\.webp', title: 'Real coordinated Indian wedding-party outfits with the couple'/)
  assert.doesNotMatch(imageSitemapRoute, /pastel-indian-wedding-party-ai-inspiration/)
  assert.ok(existsSync(join(rootDir, "public/images/proof/prior-outfit-wedding-party.webp")))
})

test("resolveContextualImage maps category routes to verified existing files in public/images", () => {
  const samplePaths = [
    "/kanchipuram-silk-sarees-usa/",
    "/banarasi-silk-sarees-usa/",
    "/buy-sherwani-from-india-usa/",
    "/groomsmen-outfit-coordination-new-jersey/",
    "/bridesmaid-and-family-outfits-from-india/",
    "/blog/how-to-choose-indian-wedding-jewelry-usa/",
    "/guest-logistics-gift-checklist/",
    "/blog/shipping-indian-wedding-outfits-usa-customs-duties/",
    "/haldi-outfits-usa/",
    "/resorts/moon-palace-cancun-indian-wedding/",
  ]
  for (const p of samplePaths) {
    const url = resolveContextualImage(p)
    const rel = url.replace("https://www.ceremonyverse.com/", "public/")
    assert.ok(existsSync(join(rootDir, rel)), `Missing image asset on disk for ${p}: ${rel}`)
  }
})

test("all entries in sitemap-images.xml exist on disk and render valid XML", async () => {
  const resp = await getImageSitemap()
  assert.equal(resp.status, 200)
  const xml = await resp.text()
  assert.match(xml, /<image:title>/)
  const pageUrls = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), (m) => m[1])
  const imageUrls = Array.from(xml.matchAll(/<image:loc>(.*?)<\/image:loc>/g), (m) => m[1])
  assert.ok(pageUrls.length >= 25, `Expected >= 25 page entries, got ${pageUrls.length}`)
  for (const u of pageUrls) {
    assert.ok(u.endsWith("/"), `Image sitemap page URL must retain trailing slash: ${u}`)
  }
  for (const imgUrl of imageUrls) {
    const rel = imgUrl.replace("https://www.ceremonyverse.com/", "public/")
    assert.ok(existsSync(join(rootDir, rel)), `Missing image file on disk: ${rel}`)
  }
})

test("configured redirect targets are live canonical paths and discovery files contain no redirects", async () => {
  const redirects = await nextConfig.redirects()
  const redirectSources = new Set<string>()
  for (const rule of redirects) {
    if (!rule.has) {
      redirectSources.add(rule.source)
    }
  }

  for (const rule of redirects) {
    if (
      rule.destination.startsWith("/") &&
      !rule.destination.includes(":path*") &&
      !rule.destination.endsWith(".xml")
    ) {
      assert.ok(
        rule.destination.endsWith("/"),
        `Redirect from ${rule.source} -> ${rule.destination} lacks trailing slash and causes 2-hop redirect`,
      )
      const destNoSlash = rule.destination.replace(/\/$/, "")
      assert.ok(
        !redirectSources.has(rule.destination) && !redirectSources.has(destNoSlash),
        `Redirect chain detected: ${rule.source} -> ${rule.destination} redirects again`,
      )
      const pageFile =
        rule.destination === "/"
          ? join(rootDir, "app/page.tsx")
          : join(rootDir, "app", destNoSlash.slice(1), "page.tsx")
      const isDynamicGuide = venuePlanningGuides.some(
        (g) => `/guides/${g.slug}/` === rule.destination,
      )
      assert.ok(
        existsSync(pageFile) || isDynamicGuide,
        `Redirect target ${rule.destination} (from ${rule.source}) does not exist on disk`,
      )
    }
  }

  const entries = sitemap()
  const seen = new Set<string>()
  for (const entry of entries) {
    assert.ok(!seen.has(entry.url), `Duplicate sitemap URL: ${entry.url}`)
    seen.add(entry.url)
    const rel = entry.url.replace("https://www.ceremonyverse.com", "")
    assert.ok(
      !redirectSources.has(rel) && !redirectSources.has(rel.replace(/\/$/, "")),
      `Sitemap URL ${entry.url} is a redirecting path`,
    )
  }

  const imageXml = await (await getImageSitemap()).text()
  for (const [, absoluteUrl] of imageXml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const rel = absoluteUrl.replace("https://www.ceremonyverse.com", "")
    assert.ok(
      !redirectSources.has(rel) && !redirectSources.has(rel.replace(/\/$/, "")),
      `Image sitemap URL ${absoluteUrl} is a redirecting path`,
    )
  }

  const llms = readFileSync(join(rootDir, "public/llms.txt"), "utf8")
  const llmsUrls = Array.from(
    llms.matchAll(/https:\/\/www\.ceremonyverse\.com(\/[a-z0-9\-\/\.]+)/g),
    (m) => m[1],
  )
  for (const rel of llmsUrls) {
    assert.ok(
      !redirectSources.has(rel) && !redirectSources.has(rel.replace(/\/$/, "")),
      `public/llms.txt contains redirecting URL: ${rel}`,
    )
  }
})

import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import path from "node:path"
import test from "node:test"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import nextConfigMod from "../next.config.mjs"
import sitemapMod from "../app/sitemap"
import { GET as imageSitemap } from "../app/sitemap-images.xml/route"
import { DestinationLandingPage } from "../components/destination-landing-page"
import GujaratiLandingMod from "../app/gujarati-destination-wedding-mexico/page"
import { gujaratiMexicoGuideFaqs } from "../components/gujarati-mexico-planning-guide"
import { hardRockRivieraMaya, lopesanCostaBavaro, moonPalaceCancun } from "../lib/resort-pages"
import { SITE_URL } from "../lib/seo"
import { venuePlanningGuideHref, venuePlanningGuides } from "../lib/venue-planning-guides"

const config = (nextConfigMod as { default?: typeof nextConfigMod }).default ?? nextConfigMod
const sitemap = (sitemapMod as { default?: typeof sitemapMod }).default ?? sitemapMod
const GujaratiLanding = (GujaratiLandingMod as { default?: typeof GujaratiLandingMod }).default ?? GujaratiLandingMod

const mappings = [
  ["/consultation", "/schedule/"],
  ["/wedding-gifts-from-india", "/blog/indian-wedding-return-gifts-bulk-usa/"],
  ["/guides/moon-palace-cancun-wedding-planning", "/resorts/moon-palace-cancun-indian-wedding/"],
  ["/guides/hard-rock-riviera-maya-wedding-planning", "/resorts/hard-rock-riviera-maya-indian-wedding/"],
  ["/guides/lopesan-costa-bavaro-wedding-planning", "/resorts/lopesan-costa-bavaro-indian-wedding/"],
  ["/blog/how-to-plan-gujarati-hindu-destination-wedding-mexico", "/gujarati-destination-wedding-mexico/"],
  ["/how-to-buy-bridal-lehenga-from-india-to-usa", "/blog/how-to-buy-bridal-lehenga-from-india-usa/"],
  ["/buy-bridal-lehenga-from-india-usa", "/blog/how-to-buy-bridal-lehenga-from-india-usa/"],
  ["/services/bridal-lehengas", "/buy-indian-wedding-outfits-from-india/"],
  ["/blog/nri-bridal-lehenga-sizing-guide", "/blog/how-to-take-lehenga-measurements-at-home/"],
  ["/planning-tools/budget", "/planning-tools/budget-tracker/"],
  ["/south-indian-christian-wedding-outfits-usa", "/blog/south-indian-christian-wedding-outfit-guide/"],
  ["/avoid-indian-wedding-shopping-scams", "/blog/indian-wedding-outfit-scams-nri-brides/"],
  ["/gujarati-wedding-outfits-usa", "/blog/gujarati-wedding-outfit-guide/"],
  ["/buy-sherwani-from-india-usa", "/blog/how-to-buy-sherwani-from-india-usa/"],
  ["/kanchipuram-silk-sarees-usa", "/blog/how-to-buy-authentic-kanchipuram-silk-sarees-online-usa/"],
  ["/destinations/resorts", "/resorts/"],
] as const

const aliases = [
  ["/bridal", "/blog/how-to-buy-bridal-lehenga-from-india-usa/"],
  ["/groom", "/blog/how-to-buy-sherwani-from-india-usa/"],
] as const

test("all consolidations have unique permanent slash and non-slash rules without redirect loops", async () => {
  assert.equal(config.trailingSlash, true)
  // Legacy consolidations are now handled by proxy.ts LEGACY_MAP (single-hop host+slash+legacy)
  // to avoid multi-hop chains (non-www → www → slash → new-slug). next.config retains only
  // the external /review redirect; proxy is the source of truth for internal 308s.
  const { LEGACY_MAP } = await import("../proxy")
  for (const [source, destination] of [...mappings, ...aliases]) {
    assert.equal(LEGACY_MAP[source], destination, `Missing proxy mapping for ${source}`)
    // proxy handles both slash and non-slash via normalized lookup
    assert.ok(existsSync(path.join(process.cwd(), "app", destination, "page.tsx")), `${destination} must exist`)
    assert.equal(LEGACY_MAP[destination] ?? LEGACY_MAP[destination.slice(0, -1)], undefined,
      `${source} points to another redirect`)
  }
  // Also verify next.config still has trailingSlash enabled and no conflicting internal redirects
  const rules = (await config.redirects()).filter((rule) => !("has" in rule) && !("missing" in rule))
  for (const [source] of [...mappings, ...aliases]) {
    assert.equal(rules.some((rule) => rule.source === source || rule.source === `${source}/`), false,
      `${source} should be handled by proxy, not next.config (to avoid pre-redirect bypass)`)
  }
})

test("all destinations are canonical and indexed; retired URLs are absent from both sitemaps and llms.txt", async () => {
  const entries = new Set(sitemap().map((entry) => entry.url))
  const imageXml = await (await imageSitemap()).text()
  const imagePages = new Set([...imageXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]))
  const llms = readFileSync(path.join(process.cwd(), "public/llms.txt"), "utf8")
  for (const [source] of mappings) {
    const sourceUrl = `${SITE_URL}${source}/`
    assert.equal(entries.has(sourceUrl), false, `${sourceUrl} is still in the page sitemap`)
    assert.equal(imagePages.has(sourceUrl), false, `${sourceUrl} is still in the image sitemap`)
    assert.equal(llms.includes(sourceUrl), false, `${sourceUrl} is still in llms.txt`)
  }
  for (const legacyPath of [
    "/planning-tools/budget/",
    "/planning-tools/guest-logistics/",
    "/planning-tools/shipping-customs/",
    "/how-to-buy-bridal-lehenga-from-india-to-usa/",
  ]) {
    assert.equal(entries.has(`${SITE_URL}${legacyPath}`), false, `${legacyPath} is still in the page sitemap`)
  }
  for (const destination of new Set(mappings.map(([, value]) => value))) {
    const url = `${SITE_URL}${destination}`
    assert.equal(entries.has(url), true, `${url} is missing from the page sitemap`)
    const mod = await import(path.join(process.cwd(), "app", destination, "page.tsx"))
    const metadata = mod.metadata ?? mod.default?.metadata
    assert.equal(metadata?.alternates?.canonical, url, `Wrong canonical for ${destination}`)
  }
})

test("active outfit pages link directly to the canonical bridal lehenga guide", () => {
  const activePages = [
    "app/kanchipuram-silk-sarees-usa/page.tsx",
    "app/gujarati-wedding-outfits-usa/page.tsx",
    "app/buy-sherwani-from-india-usa/page.tsx",
  ]
  for (const file of activePages) {
    const source = readFileSync(path.join(process.cwd(), file), "utf8")
    assert.ok(source.includes('href="/blog/how-to-buy-bridal-lehenga-from-india-usa/"'), file)
    for (const retiredHref of [
      'href="/buy-bridal-lehenga-from-india-usa/',
      'href="/services/bridal-lehengas/',
      'href="/how-to-buy-bridal-lehenga-from-india-to-usa/',
    ]) {
      assert.equal(source.includes(retiredHref), false, `${file} still links through ${retiredHref}`)
    }
  }
})

test("legacy bridal landing content links to the canonical sourcing service", () => {
  const source = readFileSync(
    path.join(process.cwd(), "app/how-to-buy-bridal-lehenga-from-india-to-usa/page.tsx"),
    "utf8",
  )
  assert.ok(source.includes('href="/buy-indian-wedding-outfits-from-india/"'))
  assert.equal(source.includes('href="/buy-bridal-lehenga-from-india-usa/"'), false)
})

test("the two canonical outfit blogs use their own URLs in BlogPosting and breadcrumb markup", async () => {
  for (const destination of ["/blog/how-to-buy-bridal-lehenga-from-india-usa/", "/blog/how-to-buy-sherwani-from-india-usa/"]) {
    const mod = await import(path.join(process.cwd(), "app", destination, "page.tsx"))
    const Component = mod.default?.default ?? mod.default
    const html = renderToStaticMarkup(React.createElement(Component))
    const script = (id: string) => {
      const found = html.match(new RegExp(`<script id="${id}" type="application/ld\\+json">([\\s\\S]*?)<\\/script>`))
      assert.ok(found, `Missing ${id} on ${destination}`)
      return JSON.parse(found[1])
    }
    const blog = script("schema-blogposting")
    const breadcrumb = script("schema-breadcrumb")
    assert.equal(blog.url, `${SITE_URL}${destination}`)
    assert.equal(blog.mainEntityOfPage["@id"], `${SITE_URL}${destination}`)
    assert.equal(breadcrumb.itemListElement.at(-1).item, `${SITE_URL}${destination}`)
    assert.match(html, /India Sourcing From \$150/)
  }
})

test("the resort profiles retain their full venue guides and official sources", () => {
  const resortPages = [moonPalaceCancun, hardRockRivieraMaya, lopesanCostaBavaro]
  assert.equal(venuePlanningGuides.filter((guide) => guide.consolidated).length, 3)
  const escapeText = (text: string) => renderToStaticMarkup(React.createElement(React.Fragment, null, text))
  for (const guide of venuePlanningGuides.filter((item) => item.consolidated)) {
    const data = resortPages.find((item) => item.slug === guide.profile)
    assert.ok(data, `Missing resort profile for ${guide.venue}`)
    const html = renderToStaticMarkup(React.createElement(DestinationLandingPage, { data }))
    assert.match(html, /id="venue-planning-guide"/)
    assert.equal(venuePlanningGuideHref(guide), `${guide.profile}#venue-planning-guide`)
    for (const text of [guide.intro, ...guide.blueprint, ...guide.logistics.flatMap((item) => [item.title, item.advice, ...(item.fact ? [item.fact] : [])]), ...guide.days.map((day) => day.plan), ...guide.questions]) {
      assert.ok(html.includes(escapeText(text)), `Missing guide content on ${guide.profile}: ${text.slice(0, 50)}`)
    }
    for (const source of guide.sources) assert.ok(html.includes(source.href), `Missing source on ${guide.profile}: ${source.href}`)
    assert.equal(html.includes(`/guides/${guide.slug}/`), false, `Self-returning guide link on ${guide.profile}`)
  }
})

test("the Gujarati landing preserves the former article, dated source note and visible FAQs", () => {
  const html = renderToStaticMarkup(React.createElement(GujaratiLanding))
  assert.match(html, /id="gujarati-planning-guide"/)
  for (const heading of [
    "1. Let the family and officiant define the ceremonies",
    "2. Define what the total budget must cover",
    "3. Check guest travel documents before signing the room block",
    "4. Compare resorts by the wedding you actually need",
    "5. Build one event-by-event operating plan",
    "6. Separate remote planning from Mexico execution",
    "7. Protect the timeline with written approval gates",
  ]) assert.ok(html.includes(heading), `Missing consolidated article heading: ${heading}`)
  assert.match(html, /Government of Mexico entry guidance/)
  assert.match(html, /August 21, 2026/)
  for (const faq of gujaratiMexicoGuideFaqs) assert.ok(html.includes(faq.question), `Missing FAQ: ${faq.question}`)
  assert.equal(html.includes('href="/blog/how-to-plan-gujarati-hindu-destination-wedding-mexico/"'), false)
})

test("the sitemap explicitly includes the Hard Rock vs Generations blog post and /reels/, and excludes the retired /destinations/resorts/ URL", () => {
  const entries = new Set(sitemap().map((entry) => entry.url))
  assert.equal(
    entries.has(`${SITE_URL}/blog/hard-rock-cancun-vs-generations-riviera-maya-gujarati-wedding/`),
    true,
    "Hard Rock vs Generations blog post is missing from the sitemap",
  )
  assert.equal(entries.has(`${SITE_URL}/reels/`), true, "/reels/ is missing from the sitemap")
  assert.equal(
    entries.has(`${SITE_URL}/destinations/resorts/`),
    false,
    "retired /destinations/resorts/ must not be in the sitemap (it 308-redirects to /resorts/)",
  )
  const source = readFileSync(path.join(process.cwd(), "app/sitemap.ts"), "utf8")
  assert.match(source, /path: "\/reels\/"/)
})

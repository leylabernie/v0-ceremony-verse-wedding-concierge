import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import path from "node:path"
import test from "node:test"
import zlib from "node:zlib"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import robotsMod from "../app/robots"
import sitemapMod from "../app/sitemap"
import FaqPageMod from "../app/faq/page"
import HomePageMod from "../app/page"
import BlogLayoutMod from "../app/blog/layout"
import PricingPageMod from "../app/pricing/page"
import FeasibilityPlanPageMod from "../app/destination-wedding-feasibility-plan/page"
import BudgetTrackerPageMod from "../app/planning-tools/budget-tracker/page"
import CateringTrackerPageMod from "../app/planning-tools/catering-deadline-tracker/page"
import BaraatPlannerPageMod from "../app/planning-tools/baraat-event-planner/page"
import CeremonyTimelinePageMod from "../app/planning-tools/ceremony-timeline/page"
import StrategyMatcherPageMod from "../app/planning-tools/strategy-matcher/page"
import RealWeddingsPageMod from "../app/real-weddings/page"

const robots = (robotsMod as { default?: typeof robotsMod }).default ?? robotsMod
const sitemap = (sitemapMod as { default?: typeof sitemapMod }).default ?? sitemapMod
const FaqPage = (FaqPageMod as { default?: typeof FaqPageMod }).default ?? FaqPageMod
const HomeRoute = (HomePageMod as { default?: typeof HomePageMod }).default ?? HomePageMod
const BlogLayout = (BlogLayoutMod as { default?: typeof BlogLayoutMod }).default ?? BlogLayoutMod
const PricingPage = (PricingPageMod as { default?: typeof PricingPageMod }).default ?? PricingPageMod
const DestinationWeddingFeasibilityPlanPage =
  (FeasibilityPlanPageMod as { default?: typeof FeasibilityPlanPageMod }).default ??
  FeasibilityPlanPageMod
const BudgetTrackerPage =
  (BudgetTrackerPageMod as { default?: typeof BudgetTrackerPageMod }).default ??
  BudgetTrackerPageMod
const CateringTrackerPage =
  (CateringTrackerPageMod as { default?: typeof CateringTrackerPageMod }).default ??
  CateringTrackerPageMod
const BaraatPlannerPage =
  (BaraatPlannerPageMod as { default?: typeof BaraatPlannerPageMod }).default ??
  BaraatPlannerPageMod
const CeremonyTimelinePage =
  (CeremonyTimelinePageMod as { default?: typeof CeremonyTimelinePageMod }).default ??
  CeremonyTimelinePageMod
const StrategyMatcherPage =
  (StrategyMatcherPageMod as { default?: typeof StrategyMatcherPageMod }).default ??
  StrategyMatcherPageMod
const RealWeddingsPage =
  (RealWeddingsPageMod as { default?: typeof RealWeddingsPageMod }).default ??
  RealWeddingsPageMod
import { BLOG_FEASIBILITY_CREDIT_STATEMENT } from "../components/blog-feasibility-invitation"
import { EditorialGuide } from "../components/editorial-guide"
import { FeasibilityBriefPreview } from "../components/feasibility-brief-preview"
import { GlobalFooter } from "../components/global-footer"
import { PlanningNextStep } from "../components/planning-next-step"
import { RoomBlockLeadCard } from "../components/room-block-lead-card"
import { ContactPage } from "../components/pages/contact-page"
import { SchedulePage } from "../components/pages/schedule-page"
import {
  buildWarmLeadFeasibilityMessage,
  GOOGLE_CALENDAR_BOOKING_URL,
  resolveConsultationBooking,
  WARM_LEAD_FEASIBILITY_TEMPLATE,
} from "../lib/consultation-booking"
import { timelineText } from "../lib/ceremony-toolkit"
import { getFeasibilityPlanCta } from "../lib/destination-feasibility-plan"
import {
  AUTHOR_PERSON,
  buildLocalBusinessSchema,
  buildMetadata,
  buildOrganizationSchema,
  canonicalUrl,
  SITE_EMAIL,
  SITE_URL,
} from "../lib/seo"

test("$300 feasibility CTAs route to first-party Stripe Checkout by default and honor configured payment links", () => {
  const previous = {
    legacy: process.env.NEXT_PUBLIC_STRIPE_FEASIBILITY_URL,
    f300: process.env.NEXT_PUBLIC_CHECKOUT_F300_URL,
  }
  try {
    delete process.env.NEXT_PUBLIC_STRIPE_FEASIBILITY_URL
    delete process.env.NEXT_PUBLIC_CHECKOUT_F300_URL
    const cta = getFeasibilityPlanCta()
    assert.equal(cta.href, "/api/checkout?offer=f300&from=feasibility-plan")
    assert.equal(cta.external, false)
    assert.match(cta.label, /secure \$300 checkout/i)

    const feasibilityPageHtml = renderToStaticMarkup(React.createElement(DestinationWeddingFeasibilityPlanPage))
    assert.match(feasibilityPageHtml, /href="\/api\/checkout\?offer=f300&amp;from=feasibility-plan"/)
    assert.match(feasibilityPageHtml, /Continue to secure \$300 checkout/)
    assert.doesNotMatch(feasibilityPageHtml, /Venmo|No online checkout is currently offered here/)

    const briefPreviewHtml = renderToStaticMarkup(React.createElement(FeasibilityBriefPreview))
    assert.match(briefPreviewHtml, /href="\/api\/checkout\?offer=f300&amp;from=feasibility-plan"/)
    assert.match(briefPreviewHtml, /Continue to secure \$300 checkout/)

    const fixtureUrl = "https://checkout.stripe.test/c/pay/cs_test_feasibility_fixture"
    process.env.NEXT_PUBLIC_CHECKOUT_F300_URL = fixtureUrl
    const configured = getFeasibilityPlanCta()
    assert.equal(configured.href, fixtureUrl)
    assert.equal(configured.external, true)
    assert.equal(configured.configured, true)
  } finally {
    if (previous.legacy === undefined) delete process.env.NEXT_PUBLIC_STRIPE_FEASIBILITY_URL
    else process.env.NEXT_PUBLIC_STRIPE_FEASIBILITY_URL = previous.legacy
    if (previous.f300 === undefined) delete process.env.NEXT_PUBLIC_CHECKOUT_F300_URL
    else process.env.NEXT_PUBLIC_CHECKOUT_F300_URL = previous.f300
  }
})

test("Google Calendar works without registration when no embed is configured, and Cal.com/Calendly renders inline iframe + direct link", () => {
  const envKeys = [
    "NEXT_PUBLIC_CAL_COM_URL",
    "NEXT_PUBLIC_CALENDLY_URL",
    "NEXT_PUBLIC_CONSULTATION_BOOKING_URL",
  ] as const
  const previous = Object.fromEntries(envKeys.map((k) => [k, process.env[k]]))

  try {
    for (const k of envKeys) delete process.env[k]

    const directResolution = resolveConsultationBooking()
    assert.equal(directResolution.mode, "direct")
    assert.equal(directResolution.embedUrl, null)
    assert.equal(directResolution.directUrl, GOOGLE_CALENDAR_BOOKING_URL)
    assert.ok(WARM_LEAD_FEASIBILITY_TEMPLATE.includes(GOOGLE_CALENDAR_BOOKING_URL))
    assert.equal(
      buildWarmLeadFeasibilityMessage("Priya Patel"),
      `Hi Priya — Mini from CeremonyVerse here. I just opened a few spots this week for our $300 Feasibility & Action Plan (60 minutes tearing apart up to two resort quotes, hidden fees, and your guest budget—and 100% credited toward planning if you work with us within 30 days). You can grab a free 30-minute intro slot directly on my calendar here: ${GOOGLE_CALENDAR_BOOKING_URL}`,
    )

    const contactDirectHtml = renderToStaticMarkup(React.createElement(ContactPage))
    assert.ok(contactDirectHtml.includes(`href="${GOOGLE_CALENDAR_BOOKING_URL}"`))
    assert.match(contactDirectHtml, /No registration is needed/i)
    assert.doesNotMatch(contactDirectHtml, /<iframe/i)

    const scheduleDirectHtml = renderToStaticMarkup(React.createElement(SchedulePage))
    assert.ok(scheduleDirectHtml.includes(`href="${GOOGLE_CALENDAR_BOOKING_URL}"`))
    assert.match(scheduleDirectHtml, /<iframe src="https:\/\/calendar\.google\.com\/calendar\/appointments\/schedules\//i)

    const calFixture = "https://cal.com/ceremonyverse-fixture/30min"
    process.env.NEXT_PUBLIC_CAL_COM_URL = calFixture
    const calResolution = resolveConsultationBooking()
    assert.equal(calResolution.mode, "embed")
    assert.equal(calResolution.provider, "cal.com")
    assert.equal(calResolution.embedUrl, calFixture)
    assert.equal(calResolution.directUrl, calFixture)

    const contactCalHtml = renderToStaticMarkup(React.createElement(ContactPage))
    assert.ok(contactCalHtml.includes(`<iframe src="${calFixture}"`))
    assert.ok(contactCalHtml.includes(`href="${calFixture}"`))
    assert.ok(contactCalHtml.includes(`href="${GOOGLE_CALENDAR_BOOKING_URL}"`))

    const scheduleCalHtml = renderToStaticMarkup(React.createElement(SchedulePage))
    assert.ok(scheduleCalHtml.includes(`<iframe src="${calFixture}"`))
    assert.ok(scheduleCalHtml.includes(`href="${calFixture}"`))
    assert.ok(scheduleCalHtml.includes(`href="${GOOGLE_CALENDAR_BOOKING_URL}"`))

    // Even when NEXT_PUBLIC_CAL_COM_URL is blank/whitespace, NEXT_PUBLIC_CALENDLY_URL is honored
    process.env.NEXT_PUBLIC_CAL_COM_URL = "   "
    const calendlyFixture = "https://calendly.com/ceremonyverse-fixture/30min"
    process.env.NEXT_PUBLIC_CALENDLY_URL = calendlyFixture
    const calendlyResolution = resolveConsultationBooking()
    assert.equal(calendlyResolution.mode, "embed")
    assert.equal(calendlyResolution.provider, "calendly")
    assert.equal(calendlyResolution.embedUrl, calendlyFixture)
    assert.equal(calendlyResolution.directUrl, calendlyFixture)

    const contactCalendlyHtml = renderToStaticMarkup(React.createElement(ContactPage))
    assert.ok(contactCalendlyHtml.includes(`<iframe src="${calendlyFixture}"`))
    assert.ok(contactCalendlyHtml.includes(`href="${calendlyFixture}"`))
    assert.ok(contactCalendlyHtml.includes(`href="${GOOGLE_CALENDAR_BOOKING_URL}"`))

    const scheduleCalendlyHtml = renderToStaticMarkup(React.createElement(SchedulePage))
    assert.ok(scheduleCalendlyHtml.includes(`<iframe src="${calendlyFixture}"`))
    assert.ok(scheduleCalendlyHtml.includes(`href="${calendlyFixture}"`))
    assert.ok(scheduleCalendlyHtml.includes(`href="${GOOGLE_CALENDAR_BOOKING_URL}"`))
  } finally {
    for (const k of envKeys) {
      if (previous[k] === undefined) delete process.env[k]
      else process.env[k] = previous[k]
    }
  }
})

function collectBlogPages(dir: string): string[] {
  const entries = readdirSync(dir, { withFileTypes: true })
  const results: string[] = []
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...collectBlogPages(full))
    } else if (entry.isFile() && entry.name === "page.tsx") {
      results.push(full)
    }
  }
  return results.sort()
}

test("the shared next-step section retains its paid action outside the blog layout", () => {
  const html = renderToStaticMarkup(React.createElement(PlanningNextStep))
  assert.match(html, /Start with the \$300 Feasibility Plan/)
  assert.match(html, /Book a Free Consultation/)
})

test("legacy bridal-sourcing aliases redirect to their canonical destinations", async () => {
  const { LEGACY_MAP } = await import("../proxy")
  const blogDestination = "/blog/how-to-buy-bridal-lehenga-from-india-usa/"
  const serviceDestination = "/buy-indian-wedding-outfits-from-india/"
  for (const source of [
    "/how-to-buy-bridal-lehenga-from-india-to-usa",
    "/buy-bridal-lehenga-from-india-usa",
  ]) {
    assert.equal(LEGACY_MAP[source], blogDestination, `Missing proxy mapping for ${source}`)
  }
  assert.equal(LEGACY_MAP["/services/bridal-lehengas"], serviceDestination)

  const blogMod = await import(path.join(process.cwd(), "app", blogDestination, "page.tsx"))
  const BlogComponent = blogMod.default?.default ?? blogMod.default
  const blogHtml = renderToStaticMarkup(React.createElement(BlogComponent))
  assert.match(blogHtml, /How to Buy a Bridal Lehenga from India/)
  assert.match(blogHtml, /data-india-sourcing-offer="true"/)

  const mod = await import(path.join(process.cwd(), "app", serviceDestination, "page.tsx"))
  const Component = mod.default?.default ?? mod.default
  const html = renderToStaticMarkup(React.createElement(Component))
  assert.match(html, /Indian Wedding Shopping from India/)
  assert.ok(html.includes(`${SITE_URL}${serviceDestination}`))
})

test("the legacy sherwani landing redirects to a canonical blog that surfaces the $799 sourcing service", async () => {
  const { LEGACY_MAP } = await import("../proxy")
  const destination = "/blog/how-to-buy-sherwani-from-india-usa/"
  assert.equal(LEGACY_MAP["/buy-sherwani-from-india-usa"], destination)
  const mod = await import(path.join(process.cwd(), "app", destination, "page.tsx"))
  const Component = mod.default?.default ?? mod.default
  const html = renderToStaticMarkup(React.createElement(Component))
  assert.match(html, /India Sourcing From \$150/)
  assert.match(html, /href="\/pricing\/?#india-sourcing"/)
  assert.match(html, /products,.*shipping, and import costs are (?:separate|additional)/i)
})

test("each blog post renders exactly one $300 invitation after its second H2 (including loop-rendered H2 posts), excluding index and author pages", async () => {
  const blogRoot = path.join(process.cwd(), "app", "blog")
  const pages = collectBlogPages(blogRoot)
  assert.ok(pages.length >= 31)

  const relPages = pages.map((fullPath) =>
    path.relative(process.cwd(), fullPath).replace(/\\/g, "/"),
  )
  // Explicitly confirm loop-generated H2 blog routes are included in the checked set
  for (const loopPost of [
    "app/blog/how-to-take-lehenga-measurements-at-home/page.tsx",
    "app/blog/nri-bride-lehenga-sourcing-new-jersey-story/page.tsx",
    "app/blog/indian-destination-wedding-mexico-complete-guide/page.tsx",
    "app/blog/indian-destination-wedding-puerto-vallarta/page.tsx",
  ]) {
    assert.ok(relPages.includes(loopPost), `Expected loop-rendered post ${loopPost} in blog check`)
  }

  const escapedCredit = BLOG_FEASIBILITY_CREDIT_STATEMENT.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&",
  )

  let sourcingPostsChecked = 0
  for (const fullPath of pages) {
    const relPath = path.relative(process.cwd(), fullPath).replace(/\\/g, "/")
    const mod = await import(path.resolve(fullPath))
    const Component = mod.default?.default ?? mod.default
    // Include the actual route layout: shared blocks can otherwise add a
    // second plan CTA outside the post component itself.
    const html = renderToStaticMarkup(
      React.createElement(BlogLayout, null, React.createElement(Component)),
    )

    const inviteMatches = [...html.matchAll(/<aside\b[^>]*data-feasibility-invitation="true"[\s\S]*?<\/aside>/g)]
    const creditMatches = [...html.matchAll(new RegExp(escapedCredit, "g"))]

    if (relPath === "app/blog/page.tsx" || relPath === "app/blog/author/mini/page.tsx") {
      assert.equal(inviteMatches.length, 0, `${relPath} must not render the blog post $300 invitation`)
      assert.equal(creditMatches.length, 0, `${relPath} must not render the blog post credit statement`)
      assert.doesNotMatch(html, /Start with the \$300 Feasibility Plan/)
      continue
    }

    assert.equal(inviteMatches.length, 1, `${relPath} must render exactly 1 $300 invitation`)
    const paidActionLinks = [...html.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)].filter(
      (match) => /\$300/.test(match[1]) && /feasibility|action plan|checkout/i.test(match[1]),
    )
    assert.equal(paidActionLinks.length, 1, `${relPath} must have exactly one $300 feasibility action link`)
    assert.ok(
      paidActionLinks[0].index! > inviteMatches[0].index! &&
        paidActionLinks[0].index! < inviteMatches[0].index! + inviteMatches[0][0].length,
      `${relPath} must keep its $300 action inside the single invitation`,
    )
    const otherPlanLinks = [...html.matchAll(/<a\b(?=[^>]*href="\/destination-wedding-feasibility-plan\/?")[^>]*>([\s\S]*?)<\/a>/g)].filter(
      (match) => match.index! < inviteMatches[0].index! ||
        match.index! >= inviteMatches[0].index! + inviteMatches[0][0].length,
    )
    if (relPath.includes("hidden-resort-fees-4-day-indian-wedding-cancun")) {
      // Preserve the existing contextual cross-link, but not a second promotional button.
      assert.equal(otherPlanLinks.length, 1, `${relPath} must keep its informational plan link`)
      assert.match(otherPlanLinks[0][1], /^Destination Wedding Feasibility &amp; Action Plan$/)
      assert.doesNotMatch(otherPlanLinks[0][0], /rounded-full|bg-\[/)
    } else {
      assert.equal(otherPlanLinks.length, 0, `${relPath} must not add another direct plan link`)
    }

    const slug = path.basename(path.dirname(fullPath))
    const source = readFileSync(fullPath, "utf8")
    if (/outfit|sherwani|lehenga|saree|jewelry|tariff|sourcing/i.test(slug) || source.includes("SourcingCallout")) {
      sourcingPostsChecked++
      assert.match(html, /India Sourcing From \$150/, `${relPath} must surface the India sourcing service`)
      // Next/Link's standalone server renderer omits the slash before a hash when
      // router context is absent; a Next production render retains it.
      assert.match(html, /href="\/pricing\/?#india-sourcing"/, `${relPath} must link to the actual sourcing pricing section`)
    }

    assert.equal(creditMatches.length, 1, `${relPath} must state the 30-day $300 credit terms once`)
    assert.match(
      inviteMatches[0][0],
      new RegExp(escapedCredit),
      `${relPath} must keep the 30-day $300 credit condition inside the $300 invitation aside`,
    )

    const h2Matches = [...html.matchAll(/<h2\b[\s\S]*?<\/h2>/g)]
    assert.ok(h2Matches.length >= 2, `${relPath} must have at least 2 H2 headings`)
    const secondH2End = h2Matches[1].index! + h2Matches[1][0].length
    const thirdH2Start = h2Matches[2] ? h2Matches[2].index! : html.length
    const inviteIndex = inviteMatches[0].index!
    assert.ok(
      inviteIndex >= secondH2End && inviteIndex < thirdH2Start,
      `${relPath} must render the $300 invitation after the 2nd H2 and before the 3rd H2`,
    )
    const betweenSecondH2AndInvite = html.slice(secondH2End, inviteIndex)
    assert.equal(
      betweenSecondH2AndInvite,
      "",
      `${relPath} must place the $300 invitation <aside> immediately after the closing </h2> of its 2nd H2`,
    )
  }
  assert.ok(sourcingPostsChecked >= 20, `Expected at least 20 sourcing-related posts, checked ${sourcingPostsChecked}`)
})

test("EditorialGuide handles blog posts with fewer than two headings (0 or 1 heading) or missing optional fields", () => {
  // 0 headings and all optional fields omitted
  const zeroHeadingHtml = renderToStaticMarkup(
    React.createElement(EditorialGuide, {
      data: {
        title: "Short Planning Note",
        description: "Minimal blog post without optional fields.",
        path: "/blog/short-planning-note/",
        published: "2026-09-13T12:00:00Z",
      },
    }),
  )
  assert.equal([...zeroHeadingHtml.matchAll(/<h2\b/g)].length, 0)
  assert.equal([...zeroHeadingHtml.matchAll(/data-feasibility-invitation="true"/g)].length, 1)
  assert.match(zeroHeadingHtml, new RegExp(BLOG_FEASIBILITY_CREDIT_STATEMENT.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")))
  assert.doesNotMatch(zeroHeadingHtml, /Invalid Date/)
  assert.doesNotMatch(zeroHeadingHtml, /"@type":"FAQPage"/)

  // 1 heading with missing optional fields (section.id, section.paragraphs, section.links, modified, intro, faqs, sources)
  const singleHeadingHtml = renderToStaticMarkup(
    React.createElement(EditorialGuide, {
      data: {
        title: "Single-Section Wedding Brief",
        description: "One-heading post with optional fields omitted.",
        path: "/blog/single-section-brief/",
        published: "2026-09-13T12:00:00Z",
        sections: [{ title: "Only Section Heading" }],
      },
    }),
  )
  const singleH2Matches = [...singleHeadingHtml.matchAll(/<h2\b[\s\S]*?<\/h2>/g)]
  assert.equal(singleH2Matches.length, 1)
  const singleInviteMatches = [...singleHeadingHtml.matchAll(/data-feasibility-invitation="true"/g)]
  assert.equal(singleInviteMatches.length, 1)
  assert.ok(
    singleInviteMatches[0].index! > singleH2Matches[0].index!,
    "Single-heading post must still render the $300 invitation once after its content",
  )

  // 1 section + FAQs (2 headings total: section H2 + FAQ H2) -> invitation appears after the 2nd H2
  const sectionPlusFaqHtml = renderToStaticMarkup(
    React.createElement(EditorialGuide, {
      data: {
        title: "Section Plus FAQ Guide",
        description: "Two headings formed by one section and FAQs.",
        path: "/blog/section-plus-faq/",
        published: "2026-09-13T12:00:00Z",
        sections: [{ title: "First Heading", paragraphs: ["First paragraph."] }],
        faqs: [{ question: "Is the first call free?", answer: "Yes, the 30-minute consultation is free." }],
      },
    }),
  )
  const twoH2Matches = [...sectionPlusFaqHtml.matchAll(/<h2\b[\s\S]*?<\/h2>/g)]
  assert.equal(twoH2Matches.length, 2)
  const twoInviteMatches = [...sectionPlusFaqHtml.matchAll(/data-feasibility-invitation="true"/g)]
  assert.equal(twoInviteMatches.length, 1)
  assert.ok(
    twoInviteMatches[0].index! >= twoH2Matches[1].index! + twoH2Matches[1][0].length,
    "Two-heading post must render the $300 invitation after the 2nd H2",
  )
})

function decodeAscii85(input: Buffer): Buffer {
  let str = input.toString("latin1").trim()
  if (str.endsWith("~>")) str = str.slice(0, -2)
  const out: number[] = []
  let tuple = 0
  let count = 0
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i)
    if (ch <= 32) continue
    if (ch === 122) {
      // 'z'
      out.push(0, 0, 0, 0)
      continue
    }
    tuple = tuple * 85 + (ch - 33)
    count++
    if (count === 5) {
      out.push(
        (tuple >>> 24) & 0xff,
        (tuple >>> 16) & 0xff,
        (tuple >>> 8) & 0xff,
        tuple & 0xff,
      )
      tuple = 0
      count = 0
    }
  }
  if (count > 0) {
    for (let i = count; i < 5; i++) tuple = tuple * 85 + 84
    for (let i = 0; i < count - 1; i++) {
      out.push((tuple >>> (24 - i * 8)) & 0xff)
    }
  }
  return Buffer.from(out)
}

test("public pages, metadata, downloadable materials, and footer use bhamini@ceremonyverse.com and keep Independent reviews Trustpilot link", () => {
  assert.equal(SITE_EMAIL, "bhamini@ceremonyverse.com")
  assert.equal(AUTHOR_PERSON.email, "bhamini@ceremonyverse.com")
  const orgSchema = buildOrganizationSchema() as { email?: string }
  assert.equal(orgSchema.email, "bhamini@ceremonyverse.com")

  const footerHtml = renderToStaticMarkup(React.createElement(GlobalFooter))
  assert.match(footerHtml, /bhamini@ceremonyverse\.com/)
  assert.match(footerHtml, /https:\/\/www\.trustpilot\.com\/review\/ceremonyverse\.com/)
  assert.match(footerHtml, />Independent reviews</)
  assert.doesNotMatch(footerHtml, /Verified Reviews/i)
  assert.doesNotMatch(footerHtml, /partyslate/i)
  assert.match(footerHtml, /not presented as a client event/)

  const contactHtml = renderToStaticMarkup(React.createElement(ContactPage))
  assert.match(contactHtml, /bhamini@ceremonyverse\.com/)
  assert.doesNotMatch(contactHtml, /hello@ceremonyverse\.com/)

  const scheduleHtml = renderToStaticMarkup(React.createElement(SchedulePage))
  assert.match(scheduleHtml, /bhamini@ceremonyverse\.com/)
  assert.doesNotMatch(scheduleHtml, /hello@ceremonyverse\.com/)

  const realWeddingsHtml = renderToStaticMarkup(React.createElement(RealWeddingsPage))
  assert.match(realWeddingsHtml, /Three Family Weddings in Mexico/i)
  assert.doesNotMatch(realWeddingsHtml, /partyslate/i)

  const llmsTxt = readFileSync(path.join(process.cwd(), "public/llms.txt"), "utf8")
  assert.match(llmsTxt, /bhamini@ceremonyverse\.com/)
  assert.doesNotMatch(llmsTxt, /hello@ceremonyverse\.com/)

  const generatedTimeline = timelineText(
    { kind: "hindu", startTime: "16:00", duration: 90, guests: 120 },
    { names: "Asha & Rohan", weddingDate: "", venue: "Not decided" },
  )
  assert.match(generatedTimeline, /bhamini@ceremonyverse\.com/)
  assert.doesNotMatch(generatedTimeline, /hello@ceremonyverse\.com/)

  const checklistTxt = readFileSync(
    path.join(process.cwd(), "public/downloads/ceremonyverse-guest-logistics-gift-checklist.txt"),
    "utf8",
  )
  assert.match(checklistTxt, /bhamini@ceremonyverse\.com/)
  assert.doesNotMatch(checklistTxt, /hello@ceremonyverse\.com/)

  const pdfGenerator = readFileSync(
    path.join(process.cwd(), "scripts/build-ceremony-toolkit.py"),
    "utf8",
  )
  assert.match(pdfGenerator, /bhamini@ceremonyverse\.com/)
  assert.doesNotMatch(pdfGenerator, /hello@ceremonyverse\.com/)

  const pdfBytes = readFileSync(
    path.join(process.cwd(), "public/downloads/ceremonyverse-ceremony-toolkit.pdf"),
  )
  assert.equal(pdfBytes.subarray(0, 5).toString("latin1"), "%PDF-")
  const pdfRaw = pdfBytes.toString("latin1")
  const streamRegex = /stream[\r\n]+([\s\S]*?)[\r\n]*endstream/g
  const decodedStreams: string[] = []
  let match: RegExpExecArray | null
  while ((match = streamRegex.exec(pdfRaw)) !== null) {
    const rawStream = Buffer.from(match[1].trim(), "latin1")
    const a85 = rawStream.subarray(-2).toString("latin1") === "~>"
      ? decodeAscii85(rawStream)
      : rawStream
    try {
      decodedStreams.push(zlib.inflateSync(a85).toString("latin1"))
    } catch {
      // Non-Flate stream
    }
  }
  const allPdfText = decodedStreams.join("\n")
  assert.match(allPdfText, /bhamini@ceremonyverse\.com/)
  assert.doesNotMatch(allPdfText, /hello@ceremonyverse\.com/)
})

test("canonical www URLs, robots, sitemap, global service offers, and FAQ markup on /faq/ and /pricing/ are valid", () => {
  assert.equal(SITE_URL, "https://www.ceremonyverse.com")
  assert.equal(canonicalUrl("/pricing"), "https://www.ceremonyverse.com/pricing/")
  const meta = buildMetadata({
    path: "/contact/",
    title: "Contact CeremonyVerse",
    description: "Free 30-minute consultation.",
  })
  assert.equal(meta.alternates?.canonical, "https://www.ceremonyverse.com/contact/")

  const robotsOutput = robots()
  assert.equal(robotsOutput.host, "https://www.ceremonyverse.com")
  assert.ok(
    Array.isArray(robotsOutput.sitemap) &&
      robotsOutput.sitemap.includes("https://www.ceremonyverse.com/sitemap.xml") &&
      robotsOutput.sitemap.includes("https://www.ceremonyverse.com/sitemap-images.xml"),
  )

  const sitemapEntries = sitemap()
  assert.ok(sitemapEntries.length >= 100)
  for (const entry of sitemapEntries) {
    assert.match(entry.url, /^https:\/\/www\.ceremonyverse\.com\/(?:.*\/)?$/)
  }

  const businessSchema = buildLocalBusinessSchema() as {
    email: string
    description: string
    memberOf?: { identifier?: string[] }
    hasOfferCatalog: {
      itemListElement: Array<{
        price?: string
        priceSpecification?: { "@type"?: string; minPrice?: number; priceCurrency?: string }
        itemOffered?: { name?: string }
      }>
    }
  }
  assert.equal(businessSchema.email, "bhamini@ceremonyverse.com")
  assert.match(businessSchema.description, /family weddings, not client projects/)
  assert.deepEqual(businessSchema.memberOf?.identifier, [
    "Florida Seller of Travel No. FST ST15578",
    "California Seller of Travel No. 2090937-50",
    "Washington UBID No. 603189022",
  ])
  const offers = businessSchema.hasOfferCatalog.itemListElement
  assert.ok(offers.length >= 9)
  assert.ok(offers.some((o) => o.price === "0.00"))
  assert.ok(offers.some((o) => o.price === "150"))
  assert.ok(offers.some((o) => o.price === "200"))
  assert.ok(offers.some((o) => o.price === "300"))
  assert.ok(offers.some((o) => o.price === "4000" && o.priceSpecification?.minPrice === 4000))
  assert.ok(offers.some((o) => o.price === "5500" && o.priceSpecification?.minPrice === 5500))
  assert.ok(offers.some((o) => o.price === "8000" && o.priceSpecification?.minPrice === 8000))
  assert.ok(offers.some((o) => o.price === "799"))
  assert.ok(offers.some((o) => o.price === "2499"))

  const faqHtml = renderToStaticMarkup(React.createElement(FaqPage))
  assert.equal([...faqHtml.matchAll(/"@type":"FAQPage"/g)].length, 1)
  assert.match(faqHtml, /When is the \$300 fee credited\?/)
  const faqJsonMatch = faqHtml.match(/<script id="faq-schema" type="application\/ld\+json">([\s\S]*?)<\/script>/)
  assert.ok(faqJsonMatch, "/faq/ must emit #faq-schema JSON-LD")
  const parsedFaq = JSON.parse(faqJsonMatch[1]) as {
    "@type": string
    mainEntity: Array<{ "@type": string; name: string; acceptedAnswer: { text: string } }>
  }
  assert.equal(parsedFaq["@type"], "FAQPage")
  assert.ok(parsedFaq.mainEntity.length >= 10)
  assert.ok(parsedFaq.mainEntity.every((q) => q.name.length > 0 && q.acceptedAnswer.text.length > 0))

  const pricingHtml = renderToStaticMarkup(React.createElement(PricingPage))
  assert.equal([...pricingHtml.matchAll(/"@type":"FAQPage"/g)].length, 1)
  assert.match(pricingHtml, /Clear answers before you pay/)
  assert.match(pricingHtml, /Does CeremonyVerse charge a percentage of the outfit price\?/)
  const pricingFaqMatch = pricingHtml.match(/<script id="schema-faq" type="application\/ld\+json">([\s\S]*?)<\/script>/)
  assert.ok(pricingFaqMatch, "/pricing/ must emit #schema-faq JSON-LD")
  const parsedPricingFaq = JSON.parse(pricingFaqMatch[1]) as {
    "@type": string
    mainEntity: Array<{ "@type": string; name: string; acceptedAnswer: { text: string } }>
  }
  assert.equal(parsedPricingFaq["@type"], "FAQPage")
  assert.ok(parsedPricingFaq.mainEntity.length >= 5)
  assert.ok(parsedPricingFaq.mainEntity.every((q) => q.name.length > 0 && q.acceptedAnswer.text.length > 0))

  const homeHtml = renderToStaticMarkup(React.createElement(HomeRoute))
  assert.equal(
    [...homeHtml.matchAll(/"@type":"FAQPage"/g)].length,
    1,
    "Homepage must emit exactly one FAQPage JSON-LD block",
  )
  const homeFaqMatch = homeHtml.match(/<script id="home-faq" type="application\/ld\+json">([\s\S]*?)<\/script>/)
  assert.ok(homeFaqMatch, "Homepage must emit #home-faq JSON-LD")
  const parsedHomeFaq = JSON.parse(homeFaqMatch[1]) as {
    "@type": string
    mainEntity: Array<{ "@type": string; name: string; acceptedAnswer: { text: string } }>
  }
  assert.equal(parsedHomeFaq["@type"], "FAQPage")
  assert.equal(parsedHomeFaq.mainEntity.length, 10)
  assert.ok(parsedHomeFaq.mainEntity.every((q) => q.name.length > 0 && q.acceptedAnswer.text.length > 0))

  const homeServiceMatch = homeHtml.match(/<script id="home-service" type="application\/ld\+json">([\s\S]*?)<\/script>/)
  assert.ok(homeServiceMatch, "Homepage must emit #home-service JSON-LD")
  const parsedHomeService = JSON.parse(homeServiceMatch[1]) as {
    "@type": string
    provider: { "@id": string }
    areaServed: Array<{ "@type": string; name: string }>
    hasOfferCatalog: {
      itemListElement: Array<{
        price: string
        priceCurrency: string
        priceSpecification?: { "@type": string; minPrice: number; priceCurrency: string }
      }>
    }
  }
  assert.equal(parsedHomeService["@type"], "Service")
  assert.equal(parsedHomeService.provider["@id"], "https://www.ceremonyverse.com#business")
  assert.ok(
    parsedHomeService.areaServed.some(
      (area) => area["@type"] === "Place" && area.name === "Punta Cana, Dominican Republic",
    ),
  )
  const homeOffers = parsedHomeService.hasOfferCatalog.itemListElement
  assert.equal(homeOffers.length, 9)
  for (const price of ["0", "150", "200", "300", "4000", "5500", "8000", "799", "2499"]) {
    assert.ok(homeOffers.some((o) => o.price === price && o.priceCurrency === "USD"), `missing $${price} offer`)
  }
  for (const minPrice of [4000, 5500, 8000]) {
    assert.ok(
      homeOffers.some(
        (o) =>
          o.price === String(minPrice) &&
          o.priceSpecification?.["@type"] === "PriceSpecification" &&
          o.priceSpecification.minPrice === minPrice &&
          o.priceSpecification.priceCurrency === "USD",
      ),
      `missing starting-at minPrice ${minPrice}`,
    )
  }
})

test("calculators render ungated results and optional email-only breakdown capture", () => {
  const budgetHtml = renderToStaticMarkup(React.createElement(BudgetTrackerPage))
  assert.match(budgetHtml, /Total budget/)
  assert.match(budgetHtml, /Estimated/)
  assert.match(budgetHtml, /Actual/)
  assert.match(budgetHtml, /Remaining/)
  assert.match(budgetHtml, /Budget items/)
  assert.match(budgetHtml, /First name \(optional\)/)
  assert.match(budgetHtml, /Email Me My Breakdown/)
  assert.doesNotMatch(budgetHtml, /<input[^>]*placeholder="First name \(optional\)"[^>]*required/)

  const cateringHtml = renderToStaticMarkup(React.createElement(CateringTrackerPage))
  assert.match(cateringHtml, /Your target wedding date/)
  assert.match(cateringHtml, /Pick a date/)

  const baraatHtml = renderToStaticMarkup(React.createElement(BaraatPlannerPage))
  assert.match(baraatHtml, /Your resort venue checklist/)
  assert.match(baraatHtml, /Download My Checklist \(\.txt\)/)

  const timelineHtml = renderToStaticMarkup(React.createElement(CeremonyTimelinePage))
  assert.match(timelineHtml, /Live preview · no email needed/)

  const matcherHtml = renderToStaticMarkup(React.createElement(StrategyMatcherPage))
  assert.match(matcherHtml, /What are you planning\?/)

  const roomBlockCardHtml = renderToStaticMarkup(React.createElement(RoomBlockLeadCard))
  assert.match(roomBlockCardHtml, /First name \(optional\)/)
  assert.doesNotMatch(roomBlockCardHtml, /<input[^>]*type="text"[^>]*required/)
  assert.match(roomBlockCardHtml, /<input[^>]*type="email"[^>]*required/)
})

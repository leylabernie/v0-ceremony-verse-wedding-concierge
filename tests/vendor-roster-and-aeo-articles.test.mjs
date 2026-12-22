import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import test from "node:test"

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8")

const hiddenFeesArticle = read("../app/blog/hidden-resort-fees-4-day-indian-wedding-cancun/page.tsx")
const cateringArticle = read("../app/blog/indian-wedding-catering-mexico-all-inclusive-resorts/page.tsx")
const destinationCostPage = read("../app/indian-destination-wedding-cost/page.tsx")
const satvikFoodGuide = read("../app/blog/jain-satvik-indian-wedding-food-mexico-resorts-checklist/page.tsx")
const miniAuthorArchive = read("../app/blog/author/mini/page.tsx")
const vendorsPage = read("../app/vendors/page.tsx")
const blogIndex = read("../app/blog/page.tsx")
const faqPage = read("../app/faq/page.tsx")
const sitemap = read("../app/sitemap.ts")
const footer = read("../components/global-footer.tsx")

test("the hidden-resort-fees article publishes the Cancún multi-day fee question with schema and honest sourcing", () => {
  assert.match(hiddenFeesArticle, /const path = "\/blog\/hidden-resort-fees-4-day-indian-wedding-cancun\/"/)
  assert.match(hiddenFeesArticle, /Hidden Resort Fees for a 4-Day Indian Wedding in Cancún/)
  assert.match(hiddenFeesArticle, /buildFaqSchema/)
  assert.match(hiddenFeesArticle, /buildBlogPosting/)
  assert.match(hiddenFeesArticle, /private-event minimums/i)
  assert.match(hiddenFeesArticle, /outside-vendor fee/i)
  assert.match(hiddenFeesArticle, /day pass/i)
  assert.match(hiddenFeesArticle, /current written proposal controls/)
  assert.match(hiddenFeesArticle, /Source note:/)
  assert.match(hiddenFeesArticle, /Updated September 13, 2026/)
})

test("the hidden-resort-fees article connects to existing cost, budget, and proposal resources", () => {
  assert.match(hiddenFeesArticle, /href="\/indian-destination-wedding-cost\/"/)
  assert.match(hiddenFeesArticle, /href="\/planning-tools\/budget-tracker\/"/)
  assert.match(hiddenFeesArticle, /href="\/before-signing-indian-wedding-resort-proposal\/"/)
  assert.match(hiddenFeesArticle, /href="\/indian-wedding-room-block-mexico\/"/)
  assert.match(hiddenFeesArticle, /href="\/destination-wedding-feasibility-plan\/"/)
  assert.match(hiddenFeesArticle, /href="\/blog\/indian-wedding-catering-mexico-all-inclusive-resorts\/"/)
})

test("the catering article answers the outside-chef question with the three documented paths and cultural requirements", () => {
  assert.match(cateringArticle, /const path = "\/blog\/indian-wedding-catering-mexico-all-inclusive-resorts\/"/)
  assert.match(cateringArticle, /Indian Wedding Catering at Mexico All-Inclusive Resorts/)
  assert.match(cateringArticle, /Path 1/)
  assert.match(cateringArticle, /Path 2/)
  assert.match(cateringArticle, /Path 3/)
  assert.match(cateringArticle, /Jain/i)
  assert.match(cateringArticle, /satvik/i)
  assert.match(cateringArticle, /prasad/i)
  assert.match(cateringArticle, /dedicated cookware/i)
  assert.match(cateringArticle, /written approval|approved in writing/)
  assert.match(cateringArticle, /family-facing coordinator/)
  assert.match(cateringArticle, /Jain Wedding Catering in Cancún: What to Confirm in Writing/)
  assert.match(cateringArticle, /Jain catering Cancun wedding/)
  assert.match(cateringArticle, /before sunset/)
  assert.match(cateringArticle, /fresh oil/)
  assert.match(cateringArticle, /permission for an outside\s+vendor/i)
  assert.match(cateringArticle, /Can a Cancún all-inclusive resort provide strict Jain wedding catering/)
  assert.match(cateringArticle, /Is Jain catering the same as pure vegetarian or satvik/)
  assert.match(cateringArticle, /Updated December 7, 2026/)
  assert.match(cateringArticle, /id="catering-sources"/)
  assert.match(cateringArticle, /Arihanta Institute/)
  assert.match(cateringArticle, /Young Jains of America/)
  assert.match(cateringArticle, /Source note:/)
})

test("the catering article cross-links the hidden-fees article and the Mexico planning guide", () => {
  assert.match(cateringArticle, /href="\/blog\/hidden-resort-fees-4-day-indian-wedding-cancun\/"/)
  assert.match(cateringArticle, /href="\/gujarati-destination-wedding-mexico\/#gujarati-planning-guide"/)
  assert.match(cateringArticle, /href="\/how-it-works\/"/)
})

test("the resort cost comparison distinguishes official offers from property-specific estimates and remains scrollable", () => {
  assert.match(destinationCostPage, /overflow-x-auto[^"]*rounded-2xl/)
  assert.match(destinationCostPage, /min-w-\[900px\]/)
  assert.match(destinationCostPage, /Direct Source/)
  assert.match(destinationCostPage, /Hyatt Ziva Puerto Vallarta/)
  assert.match(destinationCostPage, /Hyatt Zilara Cancún/)
  assert.match(destinationCostPage, /Hyatt Ziva Los Cabos/)
  assert.match(destinationCostPage, /Hyatt Ziva Cap Cana/)
  assert.match(destinationCostPage, /Hyatt Ziva Rose Hall/)
  assert.match(destinationCostPage, /Hyatt Ziva Cancún/)
  assert.match(destinationCostPage, /four-event program—it is not Hyatt&apos;s universal published starting price/)
  assert.match(destinationCostPage, /vacationeeze\.com\/indian-south-asian-destination-weddings#resorts/)
  assert.match(destinationCostPage, /hyattinclusivecollection\.com\/en\/special-offers\/south-asian-weddings/)
  assert.match(destinationCostPage, /dateModified: "2026-12-22"/)
  assert.match(destinationCostPage, /Reviewed December 22, 2026/)
  assert.match(sitemap, /path: "\/indian-destination-wedding-cost\/".*lastModified: new Date\("2026-12-22T00:00:00Z"\)/)
  assert.doesNotMatch(destinationCostPage, /Hyatt Ziva & Zilara \(Third-Party 4-Event Estimate\)/)
})

test("the Jain and satvik Mexico food guide retains its FAQs, contract clauses, honesty disclosure, and registrations", () => {
  const faqQuestions = [
    "Does an Indian or vegetarian resort menu automatically meet Jain or satvik requirements?",
    "What should a Jain wedding-food addendum say about onion, garlic, and root vegetables?",
    "How can we ask a resort to prevent cross-contact during meal preparation?",
    "Can we bring an Indian chef or Maharaj to prepare wedding meals at a Mexico resort?",
    "What is the best way to make Jain and satvik food clear to older guests?",
  ]
  for (const question of faqQuestions) assert.ok(satvikFoodGuide.includes(question), `Missing FAQ: ${question}`)

  const contractClauses = [
    "1. No onion, garlic, or root vegetables",
    "2. Separate cookware, utensils &amp; prep area",
    "3. 100% eggless wedding cake &amp; desserts",
    "4. Live Indian chef vs. &ldquo;Indian-inspired&rdquo; buffet",
    "5. Maharaj/outside chef rules &amp; vendor passes",
    "6. Separate Jain/satvik corner with large-print labeling for elders",
  ]
  for (const clause of contractClauses) assert.ok(satvikFoodGuide.includes(clause), `Missing contract clause: ${clause}`)

  assert.match(satvikFoodGuide, /<strong>Honesty note:<\/strong>/)
  assert.match(satvikFoodGuide, /zero client weddings and has no client reviews/)
  assert.match(satvikFoodGuide, /Hard Rock Hotel Cancún \(2019\)/)
  assert.match(satvikFoodGuide, /Generations Riviera Maya \(2023\)/)
  assert.match(satvikFoodGuide, /Royalton \(2024\)/)
  assert.match(satvikFoodGuide, /Florida Seller of Travel No\. FST ST15578/)
  assert.match(satvikFoodGuide, /California Seller of Travel No\. 2090937-50/)
  assert.match(satvikFoodGuide, /Washington UBID No\.\s*603189022/)

  const slug = "jain-satvik-indian-wedding-food-mexico-resorts-checklist"
  const visiblePosts = blogIndex.match(/const posts = \[([\s\S]*?)\n\];/)
  assert.ok(visiblePosts, "Missing visible blog posts array")
  const visibleGuidePost = visiblePosts[1].match(new RegExp(`\\{\\s*slug: "${slug}",([\\s\\S]*?)\\n  \\},`))
  assert.ok(visibleGuidePost, "Guide is not registered in the visible blog posts array")
  assert.match(visibleGuidePost[1], /title: "Jain & Satvik Indian Wedding Food at Mexico Resorts \(2026\)"/)
  assert.match(visibleGuidePost[1], /date: "December 2026"/)
  const destinationSlugs = blogIndex.match(/const destinationPostSlugs = new Set\(\[([\s\S]*?)\]\)/)
  assert.ok(destinationSlugs, "Missing destination post group")
  assert.match(destinationSlugs[1], new RegExp(`"${slug}"`))
  assert.match(miniAuthorArchive, new RegExp(`slug: "${slug}"`))
  assert.match(miniAuthorArchive, new RegExp(`path: "/blog/${slug}/"`))
  assert.match(miniAuthorArchive, /date: "2026-12-22"/)
  assert.match(sitemap, new RegExp(`path: "/blog/${slug}/".*lastModified: new Date\\("2026-12-22T00:00:00Z"\\)`))
})

test("the vendor roster page states the 2026/2027 expansion, requests portfolio and destination pricing, and keeps the no-fee promise", () => {
  assert.match(vendorsPage, /path: "\/vendors\/"/)
  assert.match(vendorsPage, /2026 and 2027/)
  assert.match(vendorsPage, /South Asian wedding portfolio/)
  assert.match(vendorsPage, /destination pricing sheet/i)
  assert.match(vendorsPage, /never charges vendors/i)
  assert.match(vendorsPage, /no pay-to-play/i)
  assert.match(vendorsPage, /only when a family/i)
  assert.match(vendorsPage, /Cross-promotion and referrals/i)
  assert.match(vendorsPage, /mailto:bhamini@ceremonyverse.com/)
  assert.match(vendorsPage, /buildFaqSchema/)
  assert.doesNotMatch(vendorsPage, /noIndex: true/)
})

test("the blog index lists both new articles with September 2026 dates", () => {
  assert.match(blogIndex, /slug: "hidden-resort-fees-4-day-indian-wedding-cancun"/)
  assert.match(blogIndex, /slug: "indian-wedding-catering-mexico-all-inclusive-resorts"/)
  assert.match(blogIndex, /date: "September 2026"/)
})

test("the FAQ page carries the two new AEO questions about resort fees and catering rules", () => {
  assert.match(faqPage, /What hidden fees come with a multi-day Indian wedding at a Cancún resort\?/)
  assert.match(faqPage, /Can Mexico all-inclusive resorts cook Gujarati and Hindu wedding food, or allow outside caterers\?/)
})

test("the sitemap registers the three new routes with accurate modification dates", () => {
  assert.match(
    sitemap,
    /path: "\/vendors\/", changeFrequency: "monthly", priority: 0\.6, lastModified: new Date\("2026-09-08T12:00:00-04:00"\)/,
  )
  assert.match(
    sitemap,
    /path: "\/blog\/hidden-resort-fees-4-day-indian-wedding-cancun\/", changeFrequency: "monthly", priority: 0\.8, lastModified: new Date\("2026-09-13T12:00:00Z"\)/,
  )
  assert.match(
    sitemap,
    /path: "\/blog\/indian-wedding-catering-mexico-all-inclusive-resorts\/", changeFrequency: "monthly", priority: 0\.8, lastModified: new Date\("2026-12-07T12:00:00-05:00"\)/,
  )
})

test("the global footer links the vendor page so the roster route is not orphaned", () => {
  assert.match(footer, /label: "For Wedding Vendors", href: "\/vendors\/"/)
})

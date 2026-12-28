import { BlogBottomConversionBox } from "@/components/blog-bottom-conversion-box"
import { BlogFeasibilityInvitation } from "@/components/blog-feasibility-invitation"
import { VisibleFaqs } from "@/components/visible-faqs"
import Link from "next/link"
import { SeoNav } from "@/components/seo-nav"
import { buildBlogPosting, buildBreadcrumb, buildFaqSchema, buildMetadata, JsonLd } from "@/lib/seo"

const title = "5 Hidden Traps in Indian Destination Wedding Resort Proposals (Before You Sign)"
const description =
  "Why $60k–$80k Cancún/Riviera Maya proposals rise after AV, mandap, outside-vendor and catering rules are quoted — and the 5 written checks that protect families before signing."
const path = "/blog/indian-destination-wedding-resort-proposal-traps/"
const lastModified = "2026-12-09T12:00:00-05:00"

export const metadata = buildMetadata({
  path,
  title,
  description,
  keywords: [
    "destination indian wedding planner in mexico",
    "indian wedding planner mexico",
    "moon palace cancun indian wedding cost",
    "indian destination wedding resort proposal traps",
    "cancun indian wedding hidden fees",
  ],
  publishedTime: "2026-12-09T12:00:00-05:00",
  modifiedTime: lastModified,
  authorName: "Mini",
  ogType: "article",
})

const blogPostingSchema = buildBlogPosting({
  headline: title,
  description,
  url: path,
  datePublished: "2026-12-09T12:00:00-05:00",
  dateModified: lastModified,
  authorName: "Mini",
  keywords: [
    "destination indian wedding planner in mexico",
    "indian wedding planner mexico",
    "moon palace cancun indian wedding cost",
  ],
})

const breadcrumbSchema = buildBreadcrumb([
  { name: "Blog", url: "/blog/" },
  { name: title, url: path },
])

const faqSchema = buildFaqSchema([
  {
    question: "Why do $60k–$80k Cancún proposals increase after signing?",
    answer:
      "Initial proposals often quote the base package before multi-day AV, mandap decor, outside-vendor fees, room-block minimums, and Indian catering rules are line-itemed. Request written multi-day rate sheets for each category before signing and compare the same assumptions across properties.",
  },
  {
    question: "Can we use our own decorator or AV team at Moon Palace Cancun?",
    answer:
      "Some resorts operate an in-house monopoly for AV and decor and charge $800–$1,500 per outside vendor plus 3-night room minimums. Ask for the written outside-vendor fee schedule and compare paying the fee for an independent Mexico-based team versus the in-house quote.",
  },
  {
    question: "Are $500 travel agency deposits refundable?",
    answer:
      "Do not assume a deposit is refundable or that it guarantees pricing. Read the full contract before paying, verify room-block price-match and attrition clauses in writing, and clarify where the agent’s scope ends for ceremony timelines, Maharaj logistics, and catering.",
  },
  {
    question: "How do we confirm Jain or satvik menus in writing?",
    answer:
      "Verbal assurances are not confirmation. Get Indian chef availability, separate prep and cookware protocols, ingredient lists, and outside-caterer policies in the resort’s current written event terms before the deposit depends on it.",
  },
  {
    question: "What should we negotiate before signing a room block?",
    answer:
      "Negotiate complimentary private events or upgrades upfront and verify baraat sound curfews, generator and rigging fees, hourly reception overtime, and unclaimed comp policies in writing. The resort’s written proposal controls every fee.",
  },
])

export default function BlogPost() {
  return (
    <main className="min-h-screen bg-[#faf8f5]">
      <JsonLd id="schema-blogposting" data={blogPostingSchema} />
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />
      <JsonLd id="schema-faq" data={faqSchema} />
      <SeoNav />

      <article className="mx-auto max-w-3xl px-6 py-16">
        <p className="mb-4 text-xs font-medium uppercase tracking-widest text-[#7a6841]">
          Resort proposal review · 9 min read
        </p>
        <h1 className="mb-6 font-serif text-4xl font-semibold leading-tight text-[#1f1f1f] md:text-5xl">
          {title}
        </h1>
        <p className="mb-6 text-lg leading-8 text-[#4d403a]">
          A $60k–$80k Cancún or Riviera Maya proposal for a multi-day Indian wedding can look complete on page one
          and still miss the line items that change the total. The jump rarely comes from a bad resort — it comes from
          AV, mandap decor, outside-vendor rules, room-block minimums, and catering policies that are quoted after the
          deposit.
        </p>
        <p className="mb-12 text-sm text-[#4d403a]">
          By <a href="/about/mini/" className="text-[#7a6841] underline underline-offset-4">Mini</a> · Updated
          December 9, 2026 — Drawing on the parent side of 3 Gujarati destination weddings in Mexico: Hard Rock
          Cancún (2019), Generations Riviera Maya (Feb 2023), and Royalton (2024).
        </p>

        <div className="space-y-7 text-[1.06rem] leading-8 text-[#4d403a]">
          <p>
            The pattern is consistent: families compare headline package prices, pay a $500 deposit to hold dates, and
            then receive the real multi-day numbers — private-event minimums for each day, in-house AV that cannot be
            waived, $800–$1,500 per outside vendor plus 3-night room minimums for external hair/makeup or
            photography, and catering terms that were described verbally. The five checks below are the written
            questions I now ask for every proposal before anyone signs.
          </p>

          <h2 className="pt-4 font-serif text-3xl font-semibold text-[#1f1f1f]">
            1. &ldquo;Exclusive&rdquo; In-House AV and Decor Monopolies
          </h2>
          <p>
            Many large Cancún properties bundle AV and decor through an exclusive in-house provider. The proposal
            may list a single &ldquo;production included&rdquo; line while the detailed rate sheet for multi-day Sangeet
            sound, lighting, LED walls, mandap decor, and rigging is only shared after contracting.
          </p>
          <p>
            <strong>What to do:</strong> Request written multi-day AV and Indian decor rate sheets before signing,
            itemized by event day. Compare the in-house quote against paying the outside-vendor fee for an
            independent Mexico-based team. Get the decision — in-house or approved external — in the current written
            event terms, not in an email summary.
          </p>
          <p>
            Compare the same production assumption across{" "}
            <Link href="/resorts/moon-palace-cancun-indian-wedding/" className="font-semibold text-[#7a6841] underline">
              Moon Palace Cancun
            </Link>
            ,{" "}
            <Link href="/resorts/hard-rock-riviera-maya-indian-wedding/" className="font-semibold text-[#7a6841] underline">
              Hard Rock Riviera Maya
            </Link>{" "}
            and{" "}
            <Link href="/resorts/hyatt-inclusive-collection-indian-wedding/" className="font-semibold text-[#7a6841] underline">
              Hyatt Inclusive Collection
            </Link>{" "}
            with the same stage, mandap, and Sangeet hours.
          </p>

          <h2 className="pt-4 font-serif text-3xl font-semibold text-[#1f1f1f]">
            2. Outside-Vendor Fees + 3-Night Room Minimums
          </h2>
          <BlogFeasibilityInvitation />
          <p>
            The fee you see — $800–$1,500 per outside vendor — is only half the math. External decorators,
            photographers, hair/makeup artists, and dhol players are often required to stay 3 nights in the
            room block at the group rate, even if they are needed for one event. Three vendors at $1,200 plus
            three nights at $320 becomes $4,560 before travel.
          </p>
          <p>
            <strong>What to do:</strong> Ask for the resort&rsquo;s current written outside-vendor fee schedule and
            the room-block terms that apply to external providers. Calculate the stacked cost for your actual vendor
            list across the full weekend, then decide whether to use approved in-house talent or pay the external
            premium intentionally.
          </p>

          <h2 className="pt-4 font-serif text-3xl font-semibold text-[#1f1f1f]">
            3. Opaque &ldquo;Free&rdquo; Travel Agency Deposits
          </h2>
          <p>
            &ldquo;Free&rdquo; travel planning is rarely free. A $500 deposit to hold dates may be non-refundable, may
            not guarantee pricing, and may sit with a travel agency whose scope ends where you need it most —
            ceremony timelines, Maharaj logistics, baraat permissions, and Indian catering execution.
          </p>
          <p>
            <strong>What to do:</strong> Read the full contract <em>before</em> paying the deposit. Verify
            room-block price-match, attrition, and cancellation clauses in writing. Ask where the agent&rsquo;s scope
            ends and who owns each wedding-specific responsibility — the agent, the resort, or you. Keep the signed
            proposal as the single source of truth.
          </p>

          <h2 className="pt-4 font-serif text-3xl font-semibold text-[#1f1f1f]">
            4. Verbal Promises on Jain, Satvik, or Vegetarian Menus
          </h2>
          <p>
            A banquet captain saying &ldquo;yes, we can do Jain&rdquo; is not a kitchen confirmation. Jain, satvik, and
            strict vegetarian service can require a separate Indian chef, ingredient sourcing, and dedicated prep
            areas, cookware, oil, and storage — none of which a verbal assurance covers.
          </p>
          <p>
            <strong>What to do:</strong> Get Indian chef availability, separate prep and cookware protocols,
            ingredient and oil lists, and outside-caterer policies in the resort&rsquo;s current written event terms.
            Confirm per event (Mehndi, wedding, reception) and have the family or officiant approve the written
            menu. Our{" "}
            <Link href="/blog/indian-wedding-catering-mexico-all-inclusive-resorts/" className="font-semibold text-[#7a6841] underline">
              Indian catering guide for Mexico all-inclusive resorts
            </Link>{" "}
            lists the exact kitchen questions to ask.
          </p>

          <h2 className="pt-4 font-serif text-3xl font-semibold text-[#1f1f1f]">
            5. Unclaimed Room-Block Comps and Overtime Charges
          </h2>
          <p>
            Complimentary private events, room upgrades, or resort credits are often negotiable — but only before
            signing. After contracting, unclaimed comps rarely materialize, while overtime and curfew fees do:
            baraat sound curfews, generator and rigging fees for outdoor mandaps, and $800–$1,500 per hour for
            reception overtime.
          </p>
          <p>
            <strong>What to do:</strong> Negotiate comps and upgrades upfront and verify baraat sound curfews,
            generator/rigging fees, and hourly reception overtime in writing. Price the overtime decision before the
            reception — not during it.
          </p>
          <p>
            For the full multi-day fee map, see the{" "}
            <Link href="/blog/hidden-resort-fees-4-day-indian-wedding-cancun/" className="font-semibold text-[#7a6841] underline">
              hidden resort fees for a 4-day Indian wedding in Cancún
            </Link>{" "}
            and the{" "}
            <Link href="/indian-destination-wedding-cost/" className="font-semibold text-[#7a6841] underline">
              complete Indian destination wedding cost guide
            </Link>
            .
          </p>

          <div className="mt-12 rounded-2xl bg-[#1f1f1f] p-8 text-center text-white">
            <h2 className="font-serif text-3xl font-semibold">Want the traps checked before you sign?</h2>
            <p className="mt-4 leading-7 text-[#e8dfd2]">
              The optional <strong className="text-white">$300 Feasibility &amp; Action Plan</strong> (contract shared
              upfront, 100% credited within 30 days) reviews your current resort proposal line by line for outside-vendor
              penalties, AV and mandap markups, and Jain/satvik catering rules — before a $500 deposit locks you in.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-4 sm:flex-row">
              <Link href="/pricing/" className="rounded-full bg-[#c5a059] px-7 py-3 font-semibold text-[#1f1f1f]">
                See Pricing
              </Link>
              <Link href="/schedule/?from=guide-proposal-traps" className="rounded-full border border-[#c5a059] px-7 py-3 font-semibold text-white">
                Schedule a Free 30-Minute Call
              </Link>
            </div>
            <p className="mt-4 text-xs leading-5 text-white/60">
              Contract shared upfront · Replies within 24 hours · 100% credited within 30 days toward planning
            </p>
          </div>

          <VisibleFaqs schema={faqSchema} />
          <p className="border-t border-[#e6dfd5] pt-6 text-sm leading-6">
            <strong>Source note:</strong> Resort AV, decor, vendor, catering, and room-block terms vary by property
            and change over time. This article describes planning questions, not any single resort&rsquo;s current
            policy. Verify every fee and inclusion directly with each property and confirm it in its current written
            event contract. Moon Palace Cancun is used as a pricing example because it is frequently quoted for Indian
            weddings; no resort affiliation or endorsement is implied.
          </p>
          <section aria-labelledby="proposal-sources" className="space-y-3 pt-3 text-sm leading-6">
            <h2 id="proposal-sources" className="font-serif text-2xl font-semibold text-[#1f1f1f]">
              Sources
            </h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <Link href="/resorts/moon-palace-cancun-indian-wedding/" className="underline">
                  Moon Palace Cancun profile
                </Link>{" "}
                — private-event minimums, AV and vendor questions to ask.
              </li>
              <li>
                <Link href="/indian-destination-wedding-planner-mexico/" className="underline">
                  Indian destination wedding planner in Mexico
                </Link>{" "}
                — planning responsibilities and how CeremonyVerse compares proposals.
              </li>
              <li>
                <Link href="/blog/indian-wedding-catering-mexico-all-inclusive-resorts/" className="underline">
                  Indian catering guide for Mexico all-inclusive resorts
                </Link>{" "}
                — Jain/satvik kitchen confirmation checklist.
              </li>
            </ul>
          </section>
        </div>
      <BlogBottomConversionBox variant="resort" />
      </article>
    </main>
  )
}

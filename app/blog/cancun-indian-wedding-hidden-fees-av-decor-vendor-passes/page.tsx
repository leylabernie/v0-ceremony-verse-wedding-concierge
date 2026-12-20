import Link from "next/link";
import { BlogFeasibilityInvitation } from "@/components/blog-feasibility-invitation";
import { VisibleFaqs } from "@/components/visible-faqs";
import { SeoNav } from "@/components/seo-nav";
import { buildBreadcrumb, buildFaqSchema, buildMetadata, JsonLd } from "@/lib/seo";

const title =
  "Cancún Indian Wedding Hidden Fees: AV, Decor, Vendor Passes & Curfews (2026) | CeremonyVerse";
const description =
  "A practical Cancún Indian wedding cost checklist for AV and décor, outside-vendor passes, Jain/satvik catering, curfews, Haldi cleanup, room-block credits, and planning roles.";
const path = "/blog/cancun-indian-wedding-hidden-fees-av-decor-vendor-passes/";
const publishedDate = "2026-12-19";
const publishedTime = "2026-12-19T12:00:00-05:00";

export const metadata = {
  ...buildMetadata({
    path,
    title,
    description,
    keywords: [
      "Cancún Indian wedding hidden fees",
      "Cancún wedding AV and decor fees",
      "Cancún outside-vendor passes Indian wedding",
      "Jain catering resort wedding Cancún",
      "Cancún Indian wedding room-block concessions",
    ],
    publishedTime,
    modifiedTime: publishedTime,
    authorName: "Bhamini (Mini) Patel",
    ogType: "article",
  }),
  title: { absolute: title },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  url: `https://www.ceremonyverse.com${path}`,
  datePublished: publishedDate,
  dateModified: publishedDate,
  author: {
    "@type": "Person",
    name: "Bhamini (Mini) Patel",
    url: "https://www.ceremonyverse.com/about/mini/",
  },
  publisher: {
    "@type": "Organization",
    name: "CeremonyVerse",
    url: "https://www.ceremonyverse.com",
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `https://www.ceremonyverse.com${path}`,
  },
};

const breadcrumbSchema = buildBreadcrumb([
  { name: "Blog", url: "/blog/" },
  { name: title, url: path },
]);

const faqSchema = buildFaqSchema([
  {
    question: "How much should we budget for hidden fees at a Cancún Indian wedding?",
    answer:
      "There is no dependable flat total for every resort. Use the article's exposure ranges only to stress-test a draft budget, then request current, itemized written quotes for each event, vendor, room-block credit, and applicable tax or service charge. Do not count a waived or included item unless the resort confirms it in writing.",
  },
  {
    question: "Can we bring our own AV company or decorator to a Cancún resort?",
    answer:
      "It depends on the property's current vendor policy and your contract. Ask whether AV, sound, lighting, décor, or installation is exclusive or preferred, and get the outside-vendor fee, access-pass rules, room-night minimums, insurance requirements, and load-in and teardown windows in writing before booking anyone.",
  },
  {
    question: "Does an 'Indian-inspired' resort menu mean the food is Jain or satvik?",
    answer:
      "No menu label alone confirms a family's requirements. Give the resort a written ingredient and preparation checklist, including any household-specific exclusions and cross-contact safeguards, then ask the chef to confirm the menu, per-person or event surcharge, tasting, and serving plan in writing.",
  },
  {
    question: "What should we confirm about late-night curfews and Haldi cleanup?",
    answer:
      "Confirm the venue's exact music and event end times, whether overtime is allowed at that venue, the current rate and staffing increments, and whether paying overtime can actually extend the event. Separately ask where Haldi is permitted, which materials are allowed, what protection and cleanup are required, and whether a deposit or damage charge applies.",
  },
  {
    question: "Who should track room-block credits and coordinate the wedding events?",
    answer:
      "Ask the travel provider or room-block contact to explain booking responsibility, any compensation or fees, qualifying room nights, credit thresholds, eligible charges, and redemption deadlines. Separately confirm who is contracted to coordinate wedding events, vendors, family decisions, and on-site execution; travel and wedding-planning scopes are not automatically the same service.",
  },
]);

const answerFirstVerdict =
  "Families should treat a Cancún wedding-package price as a starting point, not a total: AV, décor, vendor access, Jain catering, curfews, Haldi cleanup, and room-block terms can add thousands. Get each rule, fee, waiver, and credit in writing; compare the full four-day budget before signing.";

export default function BlogPost() {
  return (
    <main className="min-h-screen bg-[#faf8f5]">
      <JsonLd id="schema-article" data={articleSchema} />
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />
      <JsonLd id="schema-faq" data={faqSchema} />
      <SeoNav />

      <article className="mx-auto max-w-4xl px-6 py-16">
        <p className="mb-4 text-xs font-medium uppercase tracking-widest text-[#7a6841]">
          Destination-wedding costs · Cancún · 2026
        </p>
        <h1 className="mb-6 font-serif text-4xl font-semibold leading-tight text-[#1f1f1f] md:text-5xl">
          {title}
        </h1>
        <p className="mb-8 text-sm text-[#4d403a]">
          By{" "}
          <Link href="/about/mini/" className="text-[#7a6841] underline underline-offset-4">
            Bhamini (Mini) Patel
          </Link>{" "}
          · Updated December 2026
        </p>

        {/* Answer-First 45-word Verdict */}
        <section className="mb-8 rounded-2xl border border-[#e6dfd5] bg-white p-6 shadow-sm">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#7a6841]">
            Answer-First Verdict
          </p>
          <p className="text-lg leading-8 text-[#1f1f1f]">{answerFirstVerdict}</p>
        </section>

        <section className="mb-12 rounded-2xl border border-[#e6dfd5] bg-[#f4efe8] p-6">
          <h2 className="mb-2 font-serif text-2xl font-semibold text-[#1f1f1f]">Who this is for</h2>
          <p className="leading-7 text-[#4d403a]">
            U.S. and Canadian families comparing Cancún all-inclusive resorts for a multi-day Indian wedding—especially
            households planning traveling vendors, Jain/satvik meals, Haldi, or a room block. Use this as a written-quote
            checklist, not a promise that every resort charges every line or a substitute for the current contract.
          </p>
        </section>

        <div className="space-y-8 text-[1.06rem] leading-8 text-[#4d403a]">
          <p>
            A package price is only one part of the comparison. AV and décor controls may live in production terms;
            vendor access may sit in a separate pass policy; room-block credits may depend on booking details; and a
            menu described as &ldquo;Indian-inspired&rdquo; may not meet a family&apos;s Jain or satvik requirements. Ask for
            one itemized picture of all event days before comparing resorts. These are planning exposure ranges, not
            quotes or a current fee schedule for any named property.
          </p>

          <p>
            Track each amount, assumption, payer, and due date in our{" "}
            <Link href="/planning-tools/" className="font-semibold text-[#7a6841] underline underline-offset-4">
              wedding planning tools
            </Link>
            . If you are coordinating attire from India at the same time, our{" "}
            <Link
              href="/buy-indian-wedding-outfits-from-india/"
              className="font-semibold text-[#7a6841] underline underline-offset-4"
            >
              India wedding-outfit sourcing service
            </Link>{" "}
            is a separate workstream from travel and resort contracting.
          </p>

          <h2 className="pt-4 font-serif text-3xl font-semibold text-[#1f1f1f]">
            Seven Cancún wedding cost gaps to price before you sign
          </h2>
          <BlogFeasibilityInvitation />
          <p>
            Treat the ranges in the middle column as scenario bands for budget stress-testing. They are not resort
            averages, guaranteed charges, or verified current quotes. Ask the property and each provider for the current
            amount, what it covers, what taxes or service charges apply, and whether it is already included elsewhere.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-[#e6dfd5] bg-white shadow-sm">
            <table className="w-full border-collapse text-left text-sm leading-6 text-[#4d403a]">
              <thead>
                <tr className="border-b border-[#e6dfd5] bg-[#f4efe8] text-[#1f1f1f]">
                  <th className="p-4 font-serif text-base font-semibold">Hidden cost</th>
                  <th className="p-4 font-serif text-base font-semibold">Planning exposure</th>
                  <th className="p-4 font-serif text-base font-semibold">What to verify in writing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6dfd5]">
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">In-house AV &amp; décor monopoly</td>
                  <td className="p-4"><strong>Potential exposure: +$18k-$55k+.</strong></td>
                  <td className="p-4">
                    A resort may require or strongly prefer its own production or décor providers; equipment, power,
                    rigging, labor, setup, and teardown can be separate lines. Ask whether AV and décor are controlled
                    separately, what is exclusive, and for an event-by-event itemization before choosing a venue.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">
                    Outside-vendor passes + 3-night minimums
                  </td>
                  <td className="p-4"><strong>$800-$1,500/vendor/day + rooms.</strong></td>
                  <td className="p-4">
                    Confirm whether each vendor pays a pass, must stay a minimum of three nights, or both; ask how many
                    days and people are billed, what the pass permits, whether lodging is mandatory, and what access,
                    insurance, and load-in rules apply. Do not assume a pass buys permission to use outside AV or décor.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">
                    &ldquo;Indian-inspired&rdquo; vs. true Jain/satvik catering
                  </td>
                  <td className="p-4"><strong>Potential exposure: +$4k-$18k+.</strong></td>
                  <td className="p-4">
                    A cuisine label does not establish a household&apos;s ingredient or kitchen-handling requirements. Share
                    the family&apos;s exact exclusions and cross-contact expectations; request written chef confirmation,
                    a tasting, event-by-event pricing, and any dedicated-preparation or outside-food restrictions.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">Late-night curfews &amp; overtime</td>
                  <td className="p-4"><strong>Potential exposure: +$1,500-$5,000/hr.</strong></td>
                  <td className="p-4">
                    Get the exact end time for the venue, music, and event; the hourly rate and staffing increment; and
                    whether an extension is permitted at all. A paid overtime option may not override a property or
                    venue curfew, so confirm the last-song time and indoor backup in the contract.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">Haldi turmeric cleanup</td>
                  <td className="p-4"><strong>Potential exposure: +$500-$2,500+.</strong></td>
                  <td className="p-4">
                    Ask which spaces permit turmeric and other materials, what ground or surface protection is required,
                    who supplies cleanup, and whether a refundable deposit or damage charge applies. Record the approved
                    location, cleanup standard, and charge trigger before booking the Haldi setup.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">
                    Unclaimed room-block concessions
                  </td>
                  <td className="p-4"><strong>$5k-$20k+ in missed credits.</strong></td>
                  <td className="p-4">
                    This is potential value missed, not a standard resort fee. Ask what room nights count, which booking
                    channels and dates qualify, when the threshold is measured, what charges a credit can offset, and
                    when it expires. Request a written reconciliation and a named owner for tracking it.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">
                    &ldquo;Free&rdquo; travel agent vs. family-side planner
                  </td>
                  <td className="p-4"><strong>Scope gap—not a fixed fee.</strong></td>
                  <td className="p-4">
                    Ask who handles room bookings and guest payments, whether provider compensation or a planning fee
                    applies, and who owns event schedules, vendor decisions, family-side follow-up, and on-site wedding
                    coordination. A travel-booking service and wedding-planning scope are not automatically interchangeable.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="pt-4 font-serif text-3xl font-semibold text-[#1f1f1f]">
            How to compare the real total—not just the package
          </h2>
          <ol className="list-decimal space-y-3 pl-6">
            <li>
              Request a single itemized estimate for every event day, with AV, décor, catering, vendor access, overtime,
              cleanup, taxes, service charges, and room-block incentives shown separately.
            </li>
            <li>
              Mark each line as a confirmed quote, a contract rule, an estimate, or an unanswered question. Do not add
              a scenario amount twice if the written proposal already includes it.
            </li>
            <li>
              Assign one person to verify vendor stays and passes, and another to reconcile room-night thresholds and
              credits before the cutoff. Put the responsible contact and deadline in your shared plan.
            </li>
            <li>
              Compare the same guest count, event count, event hours, and room assumptions across resorts. If a term is
              not written down, treat it as unknown—not waived or included.
            </li>
          </ol>

          <p>
            Before signing, review the final proposal against the resort&apos;s current terms and your family&apos;s written
            requirements. The published scope and terms for the $300 Feasibility Plan are on our{" "}
            <Link href="/pricing/" className="font-semibold text-[#7a6841] underline underline-offset-4">
              pricing page
            </Link>
            . You can also{" "}
            <Link href="/schedule/" className="font-semibold text-[#7a6841] underline underline-offset-4">
              schedule a conversation
            </Link>{" "}
            before choosing a scope.
          </p>

          <div className="mt-12 rounded-2xl bg-[#1f1f1f] p-8 text-center text-white">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#c5a059]">
              Next Step Before You Sign
            </p>
            <h2 className="font-serif text-3xl font-semibold">Start with the $300 Feasibility Plan</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#e8dfd2]">
              Get help pressure-testing a resort proposal, identifying open questions, and organizing your written
              assumptions before a family commits to rooms and events. Confirm current service scope and terms before
              booking.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/pricing/"
                className="rounded-full bg-[#c5a059] px-7 py-3 font-semibold text-[#1f1f1f] transition hover:bg-[#d6b36d]"
              >
                Review Pricing &amp; Scope
              </Link>
              <Link
                href="/schedule/"
                className="rounded-full border border-[#c5a059] px-7 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Schedule a Conversation
              </Link>
            </div>
          </div>

          <p className="border-t border-[#e6dfd5] pt-6 text-sm leading-6">
            <strong>Honesty note:</strong> Mini&apos;s documented Gujarati family destination-wedding experience in Mexico
            is limited to Hard Rock Hotel Cancún (2019), Generations Riviera Maya (2023), and Royalton (2024). CeremonyVerse
            Travel registration details are Florida Seller of Travel No. FST ST15578, California Seller of Travel No.
            2090937-50, and Washington UBID No. 603189022. CeremonyVerse has completed zero client weddings. The dollar
            bands above are scenario ranges for planning—not prices verified at a named resort, current quotes, or a
            guarantee of fees; resort rules and contracts vary, so confirm every item directly in writing.
          </p>
        </div>

        <VisibleFaqs schema={faqSchema} />
      </article>
    </main>
  );
}

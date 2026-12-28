import { BlogBottomConversionBox } from "@/components/blog-bottom-conversion-box"
import Link from "next/link";
import { BlogFeasibilityInvitation } from "@/components/blog-feasibility-invitation";
import { VisibleFaqs } from "@/components/visible-faqs";
import { SeoNav } from "@/components/seo-nav";
import { AUTHOR_PERSON, buildBreadcrumb, buildFaqSchema, buildMetadata, JsonLd } from "@/lib/seo";

const title = "Jain & Satvik Indian Wedding Food at Mexico Resorts (2026)";
const description =
  "A written-contract checklist for Jain and satvik wedding meals at Mexico resorts: ingredient exclusions, separate preparation, eggless desserts, chef access, vendor rules, and clear labels for elders.";
const path = "/blog/jain-satvik-indian-wedding-food-mexico-resorts-checklist/";
const publishedDate = "2026-12-22";
const publishedTime = "2026-12-22T12:00:00-05:00";
const modifiedDate = "2026-12-22";
const modifiedTime = "2026-12-22T17:00:00Z";

export const metadata = {
  ...buildMetadata({
    path,
    title,
    description,
    keywords: [
      "Jain wedding food Mexico resorts",
      "satvik Indian wedding catering Mexico",
      "Jain resort wedding contract checklist",
      "eggless Indian wedding cake Mexico",
      "outside Indian chef Mexico resort wedding",
    ],
    publishedTime,
    modifiedTime,
    authorName: "Mini",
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
  dateModified: modifiedDate,
  author: AUTHOR_PERSON,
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
    question: "Does an Indian or vegetarian resort menu automatically meet Jain or satvik requirements?",
    answer:
      "No. Those labels do not establish your household's ingredient exclusions or preparation requirements. Give the resort a written list, ask the culinary lead to confirm each dish and handling step, and make the approved menu and any limitations part of the signed event documents.",
  },
  {
    question: "What should a Jain wedding-food addendum say about onion, garlic, and root vegetables?",
    answer:
      "Name the excluded ingredients explicitly, including onion, garlic, and the root vegetables your family avoids, and apply the rule to sauces, stocks, spice mixes, garnishes, and substitutions. Have the resort identify who checks labels and communicates changes before service.",
  },
  {
    question: "How can we ask a resort to prevent cross-contact during meal preparation?",
    answer:
      "Request written confirmation of the agreed separate cookware, utensils, work area, storage, and service tools, plus the cleaning and labeling steps the kitchen can actually follow. Discuss any limits with the culinary team and record the final handling plan rather than assuming a separate menu name means separate preparation.",
  },
  {
    question: "Can we bring an Indian chef or Maharaj to prepare wedding meals at a Mexico resort?",
    answer:
      "Do not assume outside cooking is allowed. Ask the resort what the term Maharaj means in its policy, which cooking tasks are permitted, whether the chef must use an approved kitchen, and what pass, lodging, insurance, access, or supervision rules apply. Put the permitted scope and charges in writing before booking travel.",
  },
  {
    question: "What is the best way to make Jain and satvik food clear to older guests?",
    answer:
      "Ask for a clearly separated meal corner with large-print labels naming dishes and relevant exclusions, placed where guests can read them before serving. Confirm who approves the final signs, how buffet utensils are kept with the correct dishes, and how staff will answer ingredient questions without guessing.",
  },
]);

const answerFirstVerdict =
  "For Jain or satvik wedding food at a Mexico resort, put ingredient exclusions, kitchen separation, eggless desserts, chef scope, vendor access, and elder-friendly labeling into an addendum. A cuisine label is not a guarantee; request owners, menu approval, handling steps, and event-specific pricing before paying.";

export default function BlogPost() {
  return (
    <main className="min-h-screen bg-[#faf8f5]">
      <JsonLd id="schema-article" data={articleSchema} />
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />
      <JsonLd id="schema-faq" data={faqSchema} />
      <SeoNav />

      <article className="mx-auto max-w-4xl px-6 py-16">
        <p className="mb-4 text-xs font-medium uppercase tracking-widest text-[#7a6841]">
          Destination-wedding food · Mexico · 2026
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
            U.S. and Canadian families planning Jain, satvik, or other carefully specified Indian wedding meals at an
            all-inclusive resort in Mexico. Use this as a conversation and contract checklist: household practices differ,
            and each property's kitchen, outside-chef rules, event package, and written commitments must be confirmed for
            your dates.
          </p>
        </section>

        <div className="space-y-8 text-[1.06rem] leading-8 text-[#4d403a]">
          <p>
            I would not rely on a menu heading such as &ldquo;Indian,&rdquo; &ldquo;vegetarian,&rdquo; or
            &ldquo;Jain-friendly&rdquo; to tell a kitchen what a family needs. Jain and satvik practices are not one
            universal checklist, and individual households can have different exclusions and handling expectations.
            Translate your family's requirements into named dishes, ingredients, preparation steps, service controls,
            and a written approval process before comparing menu prices.
          </p>

          <p>
            Keep the approved food plan with the event documents and track open questions, quote status, and payment dates
            in the{" "}
            <Link
              href="/planning-tools/budget-tracker/"
              className="font-semibold text-[#7a6841] underline underline-offset-4"
            >
              wedding budget tracker
            </Link>
            . For a broader view of destination costs, see the{" "}
            <Link
              href="/indian-destination-wedding-cost/"
              className="font-semibold text-[#7a6841] underline underline-offset-4"
            >
              Indian destination-wedding cost guide
            </Link>
            .
          </p>

          <h2 className="pt-4 font-serif text-3xl font-semibold text-[#1f1f1f]">
            Six food clauses to put in the resort addendum
          </h2>
          <BlogFeasibilityInvitation />
          <p>
            Treat the wording below as a starting point for discussion, not legal advice or a claim that a resort will
            accept every request. Ask the property to confirm the responsible department, any operational limits, and
            itemized event pricing in its own written contract or signed addendum. Replace bracketed details with your
            household's actual requirements.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-[#e6dfd5] bg-white shadow-sm">
            <table className="min-w-[640px] w-full border-collapse text-left text-sm leading-6 text-[#4d403a]">
              <thead>
                <tr className="border-b border-[#e6dfd5] bg-[#f4efe8] text-[#1f1f1f]">
                  <th className="p-4 font-serif text-base font-semibold">Addendum clause</th>
                  <th className="p-4 font-serif text-base font-semibold">Written clause to request</th>
                  <th className="p-4 font-serif text-base font-semibold">Confirm before signing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6dfd5]">
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">1. No onion, garlic, or root vegetables</td>
                  <td className="p-4">
                    &ldquo;For the approved [event/menu], the resort will not use onion, garlic, or the following
                    household-defined root vegetables: [list]. This applies to sauces, stocks, spice blends, garnishes,
                    marinades, and substitutions.&rdquo;
                  </td>
                  <td className="p-4">
                    Attach the family's ingredient list, name the person checking packaged ingredients, and define how
                    the kitchen will flag an unavailable ingredient or proposed substitution before preparation.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">
                    2. Separate cookware, utensils &amp; prep area
                  </td>
                  <td className="p-4">
                    &ldquo;The resort will prepare the approved dishes using the agreed clean cookware, utensils,
                    preparation surface, storage, and service tools identified in the attached handling plan.&rdquo;
                  </td>
                  <td className="p-4">
                    Specify what separation means to your household; confirm cleaning, storage, buffet utensils, staff
                    handoff, and any limitations with the chef rather than assuming dedicated facilities are available.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">
                    3. 100% eggless wedding cake &amp; desserts
                  </td>
                  <td className="p-4">
                    &ldquo;The wedding cake and listed desserts will be made without egg or egg-derived ingredients, with
                    the approved recipes or product specifications attached. No substitute will be served without prior
                    written approval.&rdquo;
                  </td>
                  <td className="p-4">
                    Identify every cake and dessert, including tastings and children&apos;s options; request ingredient
                    confirmation, handling details relevant to the family, serving counts, and a substitution protocol.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">
                    4. Live Indian chef vs. &ldquo;Indian-inspired&rdquo; buffet
                  </td>
                  <td className="p-4">
                    &ldquo;The event menu will be prepared by [named/qualified chef or agreed resort culinary team] to
                    the attached approved dishes and recipes. The resort will not replace this scope with an
                    &lsquo;Indian-inspired&rsquo; menu without written approval.&rdquo;
                  </td>
                  <td className="p-4">
                    Define whether a live chef, live station, or chef-led resort kitchen is actually included; list
                    staffing hours, tasting, equipment, service style, price, and the fallback if the named cook is
                    unavailable.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">
                    5. Maharaj/outside chef rules &amp; vendor passes
                  </td>
                  <td className="p-4">
                    &ldquo;The following outside chef/Maharaj is permitted to perform [specified tasks] at [approved
                    location] during [hours], subject to the access and kitchen conditions attached to this agreement.&rdquo;
                  </td>
                  <td className="p-4">
                    Ask whether cooking, supervising, plating, or advising is permitted; confirm kitchen access, pass
                    charges, lodging minimums, insurance, credentials, approved equipment, load-in, and who supervises.
                    Do not book travel on an assumed verbal exception.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">
                    6. Separate Jain/satvik corner with large-print labeling for elders
                  </td>
                  <td className="p-4">
                    &ldquo;The buffet will include a clearly separated [Jain/satvik] service area with large-print,
                    high-contrast labels for each approved dish and its listed exclusions. Each dish will have its own
                    serving utensil, and staff will use the attached approved information when answering questions.&rdquo;
                  </td>
                  <td className="p-4">
                    Approve signs in advance; set readable type and placement, dish names, exclusion notes, separate
                    utensils, replenishment responsibility, translation needs, and an escalation contact for ingredient
                    questions.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="pt-4 font-serif text-3xl font-semibold text-[#1f1f1f]">
            Turn family requirements into an approval workflow
          </h2>
          <ol className="list-decimal space-y-3 pl-6">
            <li>
              Ask the couple and family decision-makers to agree on an ingredient and handling sheet, including any
              household-specific differences. Avoid making the resort interpret a broad label on its own.
            </li>
            <li>
              Have the culinary contact return a named menu, ingredient confirmations, preparation plan, dessert list,
              and clear answer on whether an outside chef can participate in the requested role.
            </li>
            <li>
              Record event-by-event prices, taxes or service charges, headcount assumptions, tasting terms, deadlines,
              payment responsibility, and the approval contact. Mark unanswered items as open—not included or waived.
            </li>
            <li>
              Reconfirm the approved plan before each event and agree on how substitutions, service-station changes, or
              staffing changes will be communicated and approved.
            </li>
          </ol>

          <p>
            If a resort proposal is difficult to compare, I use a written question list rather than guessing at what a
            package includes. The scope and current terms for CeremonyVerse&apos;s $300 Feasibility Plan are on the{" "}
            <Link href="/pricing/" className="font-semibold text-[#7a6841] underline underline-offset-4">
              pricing page
            </Link>
            . You can also{" "}
            <Link href="/schedule/?from=guide-jain-catering" className="font-semibold text-[#7a6841] underline underline-offset-4">
              schedule a conversation
            </Link>{" "}
            to discuss whether that service fits your needs.
          </p>

          <div className="mt-12 rounded-2xl bg-[#1f1f1f] p-8 text-center text-white">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#c5a059]">
              Next Step Before You Sign
            </p>
            <h2 className="font-serif text-3xl font-semibold">Start with the $300 Feasibility Plan</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#e8dfd2]">
              Get help organizing a resort proposal, identifying unanswered catering and access questions, and recording
              written assumptions before your family commits. Confirm current service scope and terms before booking.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/pricing/"
                className="rounded-full bg-[#c5a059] px-7 py-3 font-semibold text-[#1f1f1f] transition hover:bg-[#d6b36d]"
              >
                Review Pricing &amp; Scope
              </Link>
              <Link
                href="/schedule/?from=guide-jain-catering"
                className="rounded-full border border-[#c5a059] px-7 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Schedule a Conversation
              </Link>
            </div>
          </div>

          <p className="border-t border-[#e6dfd5] pt-6 text-sm leading-6">
            <strong>Honesty note:</strong> CeremonyVerse has completed zero client weddings and has no client reviews to
            cite here. Mini&apos;s only referenced Mexico wedding experience is her family&apos;s Hard Rock Hotel Cancún (2019),
            Generations Riviera Maya (2023), and Royalton (2024) weddings. CeremonyVerse Travel registration disclosures:
            Florida Seller of Travel No. FST ST15578, California Seller of Travel No. 2090937-50, and Washington UBID No.
            603189022. This guide is a planning aid, not a guarantee of a resort&apos;s policies, kitchen capability, or
            contractual acceptance.
          </p>
        </div>

        <VisibleFaqs schema={faqSchema} />

        <section
          aria-labelledby="article-sources"
          className="mx-auto mt-12 max-w-4xl rounded-2xl border border-[#e6dfd5] bg-white p-6"
        >
          <h2 id="article-sources" className="font-serif text-3xl font-semibold text-[#1f1f1f]">
            Sources &amp; Methodology
          </h2>
          <p className="mt-4 leading-7 text-[#4d403a]">
            This checklist translates family dietary requirements into questions to confirm with the selected property;
            it does not represent a published promise from any resort. Begin with your household&apos;s own guidance, then
            ask the venue&apos;s culinary and events teams for the current proposal and signed terms.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-[#4d403a]">
            <li>
              <Link href="/blog/indian-wedding-catering-mexico-all-inclusive-resorts/" className="underline">
                Indian Wedding Catering at Mexico All-Inclusive Resorts
              </Link>{" "}
              — related questions about menu approval, kitchen handling, and outside-chef permissions.
            </li>
            <li>
              <Link href="/blog/cancun-indian-wedding-hidden-fees-av-decor-vendor-passes/" className="underline">
                Cancún Indian Wedding Hidden Fees: AV, Decor, Vendor Passes &amp; Curfews
              </Link>{" "}
              — a companion checklist for written access rules and event costs.
            </li>
            <li>
              <a
                href="https://hotel.hardrock.com/cancun/weddings-faqs.aspx"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                Hard Rock Hotel Cancún wedding FAQs
              </a>{" "}
              — a property-specific official reference; verify current terms directly with your chosen resort.
            </li>
            <li>
              <a
                href="https://www.royaltonresorts.com/special-occasions/weddings"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                Royalton official wedding information
              </a>{" "}
              — a property-specific official reference, not a general catering or fee schedule.
            </li>
          </ul>
          <p className="mt-5 leading-7 text-[#4d403a]">
            <strong>Methodology and fee disclosure:</strong> No market-wide fee survey or resort quote was used to create
            this checklist. Any fee band discussed during planning should be treated only as an illustrative planning
            range—not a published resort quote, current verified price, average, or guaranteed charge. Obtain current,
            itemized written pricing for your property, event, headcount, and dates, including taxes and service charges.
          </p>
        </section>
      <BlogBottomConversionBox variant="resort" />
      </article>
    </main>
  );
}

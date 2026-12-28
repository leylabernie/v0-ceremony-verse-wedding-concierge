import { BlogBottomConversionBox } from "@/components/blog-bottom-conversion-box"
import Link from "next/link";
import { BlogFeasibilityInvitation } from "@/components/blog-feasibility-invitation";
import { SeoNav } from "@/components/seo-nav";
import { buildBreadcrumb, buildMetadata, JsonLd } from "@/lib/seo";

const title = "Hard Rock Hotel Cancún vs. Generations Riviera Maya for a Gujarati Wedding";
const description =
  "Honest comparison of Hard Rock Hotel Cancún and Generations Riviera Maya for 100–150 guest US and Canadian NRI Gujarati and Hindu weddings—covering Jain catering, Baraat routes, vendor fees, room-block attrition, and rain backups.";
const path = "/blog/hard-rock-cancun-vs-generations-riviera-maya-gujarati-wedding/";
const publishedDate = "2026-12-17";
const modifiedDate = "2026-12-27";

export const metadata = buildMetadata({
  path,
  title,
  description,
  keywords: [
    "Hard Rock Hotel Cancun Gujarati wedding",
    "Generations Riviera Maya Indian wedding",
    "Cancun vs Riviera Maya Gujarati wedding",
    "Indian destination wedding Mexico resort comparison",
    "NRI Hindu destination wedding Cancun",
    "Jain catering Cancun Riviera Maya wedding",
  ],
  publishedTime: "2026-12-17T12:00:00-05:00",
  modifiedTime: "2026-12-27T12:00:00-05:00",
  authorName: "Bhamini (Mini) Patel",
  ogType: "article",
});

const faqs = [
  {
    question: "Which resort is better for a 100–150 guest Gujarati or Hindu destination wedding?",
    answer:
      "Hard Rock Hotel Cancún generally suits couples prioritizing high-energy Garba nights, larger indoor ballroom rain backups, and a ~20-minute transfer from Cancún International Airport (CUN). Generations Riviera Maya—connected to adults-only El Dorado Royale—tends to fit families who want a calmer, all-suite multi-generational stay where kids, parents, and grandparents remain close together.",
  },
  {
    question: "How do I guarantee Jain, satvik, or pure-vegetarian food without cross-contamination?",
    answer:
      "Do not rely on verbal assurances that the resort 'does Indian weddings.' Attach a written catering addendum specifying no onion, no garlic, and no root vegetables for Jain menus, separate prep surfaces and dedicated utensils, clear chafing-dish labeling, ghee versus oil confirmation, and whether an on-site Indian chef or dedicated kitchen team will oversee service.",
  },
  {
    question: "Are outside-vendor fees and AV minimums negotiable before signing?",
    answer:
      "Resort vendor rules are easiest to clarify before you sign the group room-block contract. Ask for the full written schedule covering per-vendor outside-vendor fees, day-pass or overnight-room requirements, in-house AV/decor minimums, buyout options, and how local taxes and service charges apply to each line item. Always treat estimates as illustrative until confirmed in your signed contract.",
  },
  {
    question: "What should US and Canadian NRI families watch for in room-block attrition clauses?",
    answer:
      "Review deposit schedules, attrition thresholds (typically the percentage of blocked rooms you must fill to avoid penalties), drop dates for releasing unsold inventory, and whether unused rooms can be reallocated across room categories. For mixed US and Canadian guest lists, confirm USD vs. CAD billing currency, exchange-rate risk, and how individual guest booking links handle payment deadlines.",
  },
  {
    question: "Are these observations based on client weddings or personal family experience?",
    answer:
      "Everything in this comparison reflects Mini's real, firsthand experience from three family weddings—Hard Rock Hotel Cancún (2019), Generations Riviera Maya (February 2023), and Royalton (2024)—not fabricated client weddings or reviews. Resort policies, fees, and kitchen rules change frequently, so always verify current terms in writing for your exact dates.",
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  url: `https://www.ceremonyverse.com${path}`,
  datePublished: publishedDate,
  dateModified: modifiedDate,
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

const faqSchema = {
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
};

export default function BlogPost() {
  return (
    <main className="min-h-screen bg-[#faf8f5]">
      <JsonLd id="schema-article" data={articleSchema} />
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />
      <JsonLd id="schema-faq" data={faqSchema} />
      <SeoNav />

      <article className="mx-auto max-w-4xl px-6 py-16">
        <p className="mb-4 text-xs font-medium uppercase tracking-widest text-[#7a6841]">
          Resort Comparison · Gujarati &amp; Hindu Destination Weddings
        </p>
        <h1 className="mb-6 font-serif text-4xl font-semibold leading-tight text-[#1f1f1f] md:text-5xl">
          {title}
        </h1>
        <p className="mb-8 text-sm text-[#4d403a]">
          By{" "}
          <Link href="/about/mini/" className="text-[#7a6841] underline underline-offset-4">
            Bhamini (Mini) Patel
          </Link>{" "}
          · Published December 17, 2026 · Updated December 27, 2026
        </p>

        {/* Answer-First Verdict (46 words) */}
        <section className="mb-12 rounded-2xl border border-[#e6dfd5] bg-white p-6 shadow-sm">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#7a6841]">
            Answer-First Verdict
          </p>
          <p className="text-lg leading-8 text-[#1f1f1f]">
            For 100–150 guest US and Canadian NRI Gujarati and Hindu destination weddings, choose{" "}
            <strong>Hard Rock Hotel Cancún</strong> for high-energy Garba, larger indoor ballroom rain backups, and
            ~20-minute CUN transfers, or <strong>Generations Riviera Maya</strong> (connected to adults-only El Dorado
            Royale) for a calmer all-suite multi-generational family vibe.
          </p>
        </section>

        <div className="space-y-8 text-[1.06rem] leading-8 text-[#4d403a]">
          <p>
            US and Canadian NRI families comparing Cancún&apos;s Hotel Zone against the Riviera Maya corridor quickly
            learn that two resorts can both market themselves as &ldquo;South Asian wedding friendly&rdquo; while
            running very different operations once 100–150 guests, elders, baraatis, decorators, and kitchen teams
            arrive. Before locking in a room block, stress-test your numbers in our{" "}
            <Link
              href="/planning-tools/budget-tracker/"
              className="font-semibold text-[#7a6841] underline underline-offset-4"
            >
              Budget Calculator
            </Link>{" "}
            and review our{" "}
            <Link
              href="/nri-gujarati-wedding-planning-guide/"
              className="font-semibold text-[#7a6841] underline underline-offset-4"
            >
              Resort Strategy Matcher
            </Link>
            .
          </p>

          <h2 className="pt-4 font-serif text-3xl font-semibold text-[#1f1f1f]">
            Side-by-Side Comparison: Hard Rock Cancún vs. Generations Riviera Maya
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-[#e6dfd5] bg-white shadow-sm">
            <table className="w-full border-collapse text-left text-sm leading-6 text-[#4d403a]">
              <thead>
                <tr className="border-b border-[#e6dfd5] bg-[#f4efe8] text-[#1f1f1f]">
                  <th className="p-4 font-serif text-base font-semibold">Planning Factor</th>
                  <th className="p-4 font-serif text-base font-semibold">
                    Hard Rock Hotel Cancún (2019 · ~150 Guests)
                  </th>
                  <th className="p-4 font-serif text-base font-semibold">
                    Generations Riviera Maya (Feb 2023 · ~130 Guests)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6dfd5]">
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">Overall vibe &amp; best fit</td>
                  <td className="p-4">
                    High-energy Hotel Zone atmosphere suited to lively Garba, Sangeet, and Baraat crowds who want
                    nightlife and constant activity.
                  </td>
                  <td className="p-4">
                    Calmer, family-first all-suite property connected to adults-only El Dorado Royale—great for
                    multi-generational groups with kids and grandparents.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">Transfer time from CUN</td>
                  <td className="p-4">
                    Approximately 20 minutes from Cancún International Airport (CUN)—convenient for staggered US and
                    Canadian flight arrivals.
                  </td>
                  <td className="p-4">
                    Longer Riviera Maya highway transfer south of CUN; plan group shuttle waves and elder comfort breaks
                    intentionally.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">Indoor ballroom rain backups</td>
                  <td className="p-4">
                    Larger indoor ballroom capacity makes weather backups more straightforward for 100–150 guest Garba,
                    ceremony, and reception events.
                  </td>
                  <td className="p-4">
                    More intimate indoor backup options; confirm exact seated capacity, ceiling height, and mandap
                    clearance in writing before committing.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">Room-block proximity for elders</td>
                  <td className="p-4">
                    Vertical tower layout relies on central elevator banks—request same-tower, lower-floor rooms near
                    elevators for mobility-limited guests.
                  </td>
                  <td className="p-4">
                    All-suite layout encourages multi-generational clustering—confirm building numbers and shaded
                    walkways to ceremony and dining venues in writing.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">Jain / satvik / pure-veg catering</td>
                  <td className="p-4">
                    Attach a written addendum for no onion/garlic/root vegetables, dedicated prep tools, and chafing
                    labels. Verify on-site Indian chef availability.
                  </td>
                  <td className="p-4">
                    Require the same written Jain/satvik addendum: separate cookware, ghee vs. oil verification, zero
                    cross-contamination with non-veg stations, and pre-event tasting sign-off.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">Baraat routes &amp; noise cutoffs</td>
                  <td className="p-4">
                    Confirm exact Baraat route distance, pavement terrain, horse/vehicle approvals, dhol volume rules,
                    outdoor noise cutoffs, and ballroom rain pivot.
                  </td>
                  <td className="p-4">
                    Verify walkway width, surface terrain (sand vs. paved), horse or classic-car clearances, sound
                    curfews, and indoor backup options for unexpected wind or rain.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">Outside vendor fees &amp; AV/decor</td>
                  <td className="p-4">
                    Outside-vendor passes, buyouts, and in-house AV/decor minimums vary by contract—get written fee
                    schedules for DJ, photo, video, and makeup before signing.
                  </td>
                  <td className="p-4">
                    Request itemized vendor-pass and day-pass rules, preferred-vendor lists, and all applicable local
                    taxes and service charges in writing prior to deposit.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">Room-block attrition &amp; currency</td>
                  <td className="p-4">
                    Confirm deposit schedule, attrition threshold, drop dates, and release clauses; verify USD vs. CAD
                    billing rules for Canadian guests.
                  </td>
                  <td className="p-4">
                    Review multi-room-category clustering across Generations and El Dorado Royale, release deadlines,
                    and guest payment link currencies in writing.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="pt-4 font-serif text-3xl font-semibold text-[#1f1f1f]">
            4 Core Buyer Questions to Lock Down Before You Sign
          </h2><BlogFeasibilityInvitation />
          <p>
            Private resort group contracts vary by season, guest count, and event calendar, so I never publish guessed
            private contract rates. Where numbers come up during planning, treat them as illustrative benchmarks only
            until your resort sends a signed proposal and itemized event addendum.
          </p>

          <h3 className="font-serif text-2xl font-semibold text-[#1f1f1f]">
            1. Jain, Satvik &amp; Pure-Vegetarian Catering
          </h3>
          <p>
            Saying &ldquo;we accommodate Indian weddings&rdquo; is not the same as running a disciplined Jain or satvik
            kitchen. At both Hard Rock Hotel Cancún and Generations Riviera Maya, ask for written confirmation of:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Dedicated prep &amp; cross-contamination protocols:</strong> Separate cutting boards, pots, pans,
              frying oil, and serving utensils kept away from meat, seafood, egg, onion, and garlic stations.
            </li>
            <li>
              <strong>Written addendum clauses:</strong> Spell out exact ingredient exclusions (no onion, no garlic, no
              potatoes or root vegetables where Jain rules apply), separate chafing-dish labeling, and clear signage for
              elders.
            </li>
            <li>
              <strong>On-site Indian chef rules:</strong> Confirm whether an in-house Indian chef leads menu execution
              for your dates, or whether bringing an external Indian chef triggers extra kitchen-supervision fees or
              health-permit paperwork.
            </li>
          </ul>

          <h3 className="font-serif text-2xl font-semibold text-[#1f1f1f]">
            2. Baraat Routes, Terrain &amp; Rain Backups
          </h3>
          <p>
            A joyful Baraat depends on logistics more than marketing photos. Walk through these details on paper before
            putting down a deposit:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Distance &amp; terrain:</strong> Measure the actual walking route in daylight and check whether it
              is paved, sloped, or soft sand—especially for elders, saris, and sherwanis.
            </li>
            <li>
              <strong>Horse &amp; vehicle approvals:</strong> Confirm whether a Baraat horse, carriage, or vintage car
              is permitted on that exact route, what insurance or handler paperwork is required, and who owns cleanup.
            </li>
            <li>
              <strong>Noise cutoffs &amp; indoor ballroom/rain backups:</strong> Verify outdoor dhol and DJ volume
              curfews and confirm the exact indoor ballroom or foyer backup if wind, heat, or rain forces a pivot—this
              is an area where Hard Rock Hotel Cancún&apos;s larger indoor ballrooms often give bigger crowds extra
              breathing room.
            </li>
          </ul>

          <h3 className="font-serif text-2xl font-semibold text-[#1f1f1f]">
            3. Outside Vendor Fees &amp; In-House AV / Decor Minimums
          </h3>
          <p>
            This is where budgets drift fastest for 100–150 guest weddings. Before signing, ask for the resort&apos;s
            current written fee sheet covering:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Vendor passes &amp; buyout options:</strong> Clarify whether outside vendors (DJ, dhol, photo,
              video, hair/makeup, decor) pay a per-person day pass, a flat outside-vendor surcharge per event, or must
              stay overnight on property as registered guests.
            </li>
            <li>
              <strong>In-house AV &amp; decor minimums:</strong> Check whether you are required to use the in-house AV
              company for staging, lighting, trussing, or sound—and whether bringing your own decor team triggers a
              buyout fee or load-in window limits.
            </li>
            <li>
              <strong>Local taxes &amp; service charges:</strong> Confirm how Mexican VAT, municipal taxes, and resort
              service charges stack on top of published or illustrative vendor and catering line items so there are no
              surprises on the final invoice.
            </li>
          </ul>

          <h3 className="font-serif text-2xl font-semibold text-[#1f1f1f]">
            4. Room-Block Attrition &amp; Group Contract Terms
          </h3>
          <p>
            Your room-block contract carries the biggest financial risk of the entire weekend. Review these clauses
            carefully—ideally with an experienced eye before signing:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Deposit schedules &amp; drop dates:</strong> Map every milestone deposit and final rooming-list
              deadline against your guests&apos; actual RSVP habits.
            </li>
            <li>
              <strong>Attrition thresholds &amp; release clauses:</strong> Know the exact percentage of rooms you must
              fill before attrition penalties kick in, and verify whether there is a penalty-free room release clause
              (and by what date) if pickup runs slower than expected.
            </li>
            <li>
              <strong>USD / CAD currency &amp; guest booking notes:</strong> For mixed US and Canadian NRI guest lists,
              confirm whether the contract and guest booking portal charge in USD or CAD, how refunds or name changes
              are handled, and whether adults-only El Dorado Royale rooms count toward the same group block as
              Generations Riviera Maya suites.
            </li>
          </ul>

          <h2 className="pt-4 font-serif text-3xl font-semibold text-[#1f1f1f]">
            How to Choose Between Them for Your Family
          </h2>
          <p>
            If your priority is a lively, high-energy weekend where guests move effortlessly between pool, nightlife,
            Garba, and Baraat events with ~20-minute CUN airport transfers and larger indoor ballroom rain backups,{" "}
            <strong>Hard Rock Hotel Cancún</strong> fits that rhythm. If your priority is keeping grandparents, kids,
            and extended family together in a calmer all-suite setting—with the option for adults to enjoy connected El
            Dorado Royale—<strong>Generations Riviera Maya</strong> rewards that slower pace.
          </p>
          <p>
            Whichever property leads your shortlist, plug your guest count and illustrative event estimates into our{" "}
            <Link
              href="/planning-tools/budget-tracker/"
              className="font-semibold text-[#7a6841] underline underline-offset-4"
            >
              Budget Calculator
            </Link>{" "}
            before signing anything so you can see how vendor passes, AV minimums, and taxes shift the total.
          </p>

          <h2 className="pt-4 font-serif text-3xl font-semibold text-[#1f1f1f]">
            Practical Buyer FAQs
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <section key={faq.question} className="rounded-2xl border border-[#e6dfd5] bg-white p-6 shadow-sm">
                <h3 className="font-serif text-xl font-semibold text-[#1f1f1f]">{faq.question}</h3>
                <p className="mt-2 text-base leading-7 text-[#4d403a]">{faq.answer}</p>
              </section>
            ))}
          </div>

          {/* Closing CTA */}
          <div className="mt-12 rounded-2xl bg-[#1f1f1f] p-8 text-center text-white">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#c5a059]">
              Next Step Before You Sign
            </p>
            <h2 className="font-serif text-3xl font-semibold">
              Compare Your Cancún &amp; Riviera Maya Shortlist Before Signing
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#e8dfd2]">
              Start by modeling your guest count and event costs in our free Budget Calculator—or book a free
              30-minute consultation with Mini to discuss your Jain/satvik kitchen addendum, Baraat and rain backup
              options, vendor-fee clauses, and room-block attrition terms before committing to a deposit.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/schedule/?from=hard-rock-vs-generations"
                className="rounded-full bg-[#c5a059] px-7 py-3 font-semibold text-[#1f1f1f] transition hover:bg-[#d6b36d]"
              >
                Book Free 30-Minute Consultation
              </Link>
              <Link
                href="/planning-tools/budget-tracker/"
                className="rounded-full border border-[#c5a059] px-7 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Open the Budget Calculator
              </Link>
            </div>
          </div>

          <p className="border-t border-[#e6dfd5] pt-6 text-sm leading-6">
            <strong>Credentials &amp; transparency note:</strong> Bhamini (Mini) Patel is a Registered Seller of Travel
            via OutsideAgents.com (FL <span className="font-medium">FST ST15578</span>, CA{" "}
            <span className="font-medium">2090937-50</span>, WA <span className="font-medium">603189022</span>).
            Observations above draw from Mini&apos;s real family wedding experience across three weddings: Hard Rock
            Hotel Cancún (2019), Generations Riviera Maya (Feb 2023), and Royalton (2024)—not client weddings. Resort
            policies, vendor fees, taxes, and kitchen rules change over time; always confirm current terms in your
            signed resort contract.
          </p>
        </div>
      <BlogBottomConversionBox variant="resort" />
      </article>
    </main>
  );
}

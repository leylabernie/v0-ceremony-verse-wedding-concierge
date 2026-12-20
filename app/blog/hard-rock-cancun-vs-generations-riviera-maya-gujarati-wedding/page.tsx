import Link from "next/link";
import { BlogFeasibilityInvitation } from "@/components/blog-feasibility-invitation";
import { SeoNav } from "@/components/seo-nav";
import { buildBreadcrumb, buildMetadata, JsonLd } from "@/lib/seo";

const title = "Hard Rock Hotel Cancún vs. Generations Riviera Maya for a Gujarati Wedding";
const description =
  "A firsthand comparison of Hard Rock Hotel Cancún (2019, ~150 guests) and Generations Riviera Maya (Feb 2023, ~130 guests) from Mini's documented family weddings—covering CUN transfers, elder proximity, outside-vendor fees, mandap rules, Jain kitchens, Haldi cleanup, and Havan verification.";
const path = "/blog/hard-rock-cancun-vs-generations-riviera-maya-gujarati-wedding/";
const publishedDate = "2026-12-17";

export const metadata = buildMetadata({
  path,
  title,
  description,
  keywords: [
    "Hard Rock Hotel Cancun Gujarati wedding",
    "Generations Riviera Maya Indian wedding",
    "Cancun vs Riviera Maya Gujarati wedding",
    "Indian destination wedding Mexico resort comparison",
  ],
  publishedTime: "2026-12-17T12:00:00-05:00",
  modifiedTime: "2026-12-17T12:00:00-05:00",
  authorName: "Bhamini (Mini) Patel",
  ogType: "article",
});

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

export default function BlogPost() {
  return (
    <main className="min-h-screen bg-[#faf8f5]">
      <JsonLd id="schema-article" data={articleSchema} />
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />
      <SeoNav />

      <article className="mx-auto max-w-4xl px-6 py-16">
        <p className="mb-4 text-xs font-medium uppercase tracking-widest text-[#7a6841]">
          Resort Comparison · Gujarati Destination Weddings
        </p>
        <h1 className="mb-6 font-serif text-4xl font-semibold leading-tight text-[#1f1f1f] md:text-5xl">
          {title}
        </h1>
        <p className="mb-8 text-sm text-[#4d403a]">
          By{" "}
          <Link href="/about/mini/" className="text-[#7a6841] underline underline-offset-4">
            Bhamini (Mini) Patel
          </Link>{" "}
          · Published December 17, 2026
        </p>

        {/* Answer-First 45-word Verdict */}
        <section className="mb-12 rounded-2xl border border-[#e6dfd5] bg-white p-6 shadow-sm">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#7a6841]">
            Answer-First Verdict
          </p>
          <p className="text-lg leading-8 text-[#1f1f1f]">
            In our experience, choose <strong>Hard Rock Hotel Cancún</strong> (2019, ~150 guests) for high-energy
            Garba and Baraat crowds and shorter CUN airport transfers, or <strong>Generations Riviera Maya</strong>{" "}
            (Feb 2023, ~130 guests) for calmer, multi-generational family-first weekends. Both reflect Mini&apos;s
            documented family weddings, not client weddings.
          </p>
        </section>

        <div className="space-y-8 text-[1.06rem] leading-8 text-[#4d403a]">
          <p>
            NRI families comparing Cancún&apos;s Hotel Zone against the Riviera Maya corridor often discover that two
            resorts can look equally &ldquo;South Asian wedding friendly&rdquo; on paper while behaving very differently
            once elders, baraatis, decorators, and kitchen teams arrive. Before locking in a room block, run your
            guest count and event days through our free{" "}
            <Link href="/costs/" className="font-semibold text-[#7a6841] underline underline-offset-4">
              Budget Calculator
            </Link>{" "}
            and compare property fit with our{" "}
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
                  <td className="p-4 font-semibold text-[#1f1f1f]">Transfer time from CUN</td>
                  <td className="p-4">
                    Shorter Cancún Hotel Zone transfer—easier for staggered U.S. flight arrivals and late-night guest
                    check-ins before Welcome Night or Garba.
                  </td>
                  <td className="p-4">
                    Longer Riviera Maya highway transfer south of the airport; group shuttle waves and elder comfort
                    breaks should be scheduled intentionally.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">Room-block building proximity for elders</td>
                  <td className="p-4">
                    Vertical Hotel Zone tower layout relies on central elevator banks—request same-tower, low-floor
                    rooms near elevators for grandparents and mobility-limited guests.
                  </td>
                  <td className="p-4">
                    All-suite, family-oriented layout makes multi-generational clustering natural—confirm exact building
                    numbers and shaded walkways to ceremony and dining venues in writing.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">Outside-vendor fee structure</td>
                  <td className="p-4">
                    Preferred-vendor lists and outside-vendor surcharges can apply per vendor or per event day. Get the
                    written fee schedule for DJs, dhol players, decorators, and photo/video before signing.
                  </td>
                  <td className="p-4">
                    Outside-vendor fees and day-pass requirements for traveling Indian wedding specialists vary by
                    contract—verify whether multi-day flat rates or per-person pass fees apply.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">Mandap / stage rules</td>
                  <td className="p-4">
                    High-energy Baraat routes and Sangeet/Garba staging need confirmed load-in hours, rigging/anchoring
                    approvals, sound curfews, and ballroom backup plans for wind.
                  </td>
                  <td className="p-4">
                    Beachfront, pier/sky-deck, and lawn mandap setups carry strict anchoring, weight, and teardown-window
                    rules—verify stage dimensions and weather-backup rooms in your contract.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">Jain / satvik kitchen addendum checklist</td>
                  <td className="p-4">
                    Attach a written addendum specifying no onion, no garlic, no root vegetables, separate clean prep
                    surfaces and utensils, and dedicated chafing-dish labeling for Jain elders.
                  </td>
                  <td className="p-4">
                    Require the same written Jain/satvik addendum: dedicated cookware, ghee vs. oil verification, zero
                    cross-contamination with meat/seafood stations, and a pre-event chef tasting sign-off.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">Haldi turmeric cleanup</td>
                  <td className="p-4">
                    Confirm approved outdoor lawn or terrace zones for Haldi/Pithi, protective ground tarps, and written
                    cleaning/stain-deposit terms so turmeric does not trigger surprise charges.
                  </td>
                  <td className="p-4">
                    Verify which poolside or garden areas permit turmeric and flower-petal showers, whether hose-down
                    access is provided, and what linen/surface protection the resort requires.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#1f1f1f]">Open-flame Havan verification questions</td>
                  <td className="p-4">
                    Ask in writing: Is real wood/ghee Havan fire permitted outdoors? What fire-extinguisher, sand-base,
                    and smoke-clearance rules apply, and is an indoor backup strictly electric/flameless?
                  </td>
                  <td className="p-4">
                    Ask in writing: Does the exact ceremony venue allow an open Havan kund in coastal wind? Are fire
                    marshal permits, windscreens, or a flameless backup required if weather shifts?
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="pt-4 font-serif text-3xl font-semibold text-[#1f1f1f]">
            How to Choose Between Them for Your Family
          </h2>
          <BlogFeasibilityInvitation />
          <p>
            If your priority is a lively, high-energy weekend where guests bounce easily between pool, nightlife, and
            packed Garba and Baraat programming with minimal airport transit, <strong>Hard Rock Hotel Cancún</strong>{" "}
            fits that rhythm. If your priority is keeping grandparents, toddlers, and extended family close together in a
            calmer, suite-style setting, <strong>Generations Riviera Maya</strong> rewards that slower pace.
          </p>
          <p>
            Whichever direction you lean, model your total event minimums, vendor fees, and room-block assumptions in our{" "}
            <Link href="/costs/" className="font-semibold text-[#7a6841] underline underline-offset-4">
              free Budget Calculator
            </Link>{" "}
            first, then review our{" "}
            <Link
              href="/nri-gujarati-wedding-planning-guide/"
              className="font-semibold text-[#7a6841] underline underline-offset-4"
            >
              Resort Strategy Matcher
            </Link>{" "}
            to pressure-test your shortlist before signing a hotel contract.
          </p>

          {/* Closing consultation CTA */}
          <div className="mt-12 rounded-2xl bg-[#1f1f1f] p-8 text-center text-white">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#c5a059]">
              Next Step Before You Sign
            </p>
            <h2 className="font-serif text-3xl font-semibold">
              Compare Your Cancún &amp; Riviera Maya Shortlist Before Signing
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#e8dfd2]">
              Start with a free 30-minute consultation to walk through your guest count, Jain/satvik kitchen questions,
              Havan &amp; Haldi rules, and resort proposals—or review our flat-fee planning packages and optional written
              $300 Feasibility &amp; Action Plan (100% credited toward planning within 30 days).
            </p>
            <div className="mt-7 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/schedule/?from=hard-rock-vs-generations"
                className="rounded-full bg-[#c5a059] px-7 py-3 font-semibold text-[#1f1f1f] transition hover:bg-[#d6b36d]"
              >
                Request a Free 30-Minute Consultation
              </Link>
              <Link
                href="/pricing/"
                className="rounded-full border border-[#c5a059] px-7 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Compare Planning Packages
              </Link>
            </div>
          </div>

          <p className="border-t border-[#e6dfd5] pt-6 text-sm leading-6">
            <strong>Transparency note:</strong> Observations above draw from Mini&apos;s documented family weddings at
            Hard Rock Hotel Cancún (2019, ~150 guests) and Generations Riviera Maya (Feb 2023, ~130 guests), not client
            weddings. Resort policies, vendor fees, and fire/kitchen rules change over time—always confirm current
            terms in your written resort contract.
          </p>
        </div>
      </article>
    </main>
  );
}

import Link from "next/link"

export type BlogConversionVariant = "resort" | "sourcing"

const STRIPE_GROOM_150_URL = "https://buy.stripe.com/28E4gydiiaKv7s10TveUU07"
const STRIPE_BRIDAL_200_URL = "https://buy.stripe.com/6oUeVcguu7yj27H6dPeUU06"

/**
 * Problem-matched conversion box placed at the end of blog articles.
 *
 * Uses <h3> (never <h2>) so article H2 counts and BlogFeasibilityInvitation
 * placement after the 2nd H2 remain unchanged across release-readiness checks.
 */
export function BlogBottomConversionBox({
  variant,
}: {
  variant: BlogConversionVariant
}) {
  if (variant === "resort") {
    return (
      <section
        aria-label="Resort proposal feasibility audit"
        data-blog-conversion-box="resort"
        className="mt-10 rounded-2xl border border-[#c5a059]/60 bg-[#1f1f1f] p-7 text-white sm:p-9"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c5a059]">
          $300 Destination Wedding Feasibility &amp; Action Plan
        </p>
        <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug !text-white sm:text-3xl">
          Already have 1–2 resort proposals? Let Mini audit hidden attrition &amp; vendor fees before you sign
        </h3>
        <p className="mt-3 text-sm leading-6 text-[#e8dfd2] sm:text-base sm:leading-7">
          Compare up to two resort contracts line by line in writing — covering room-block attrition, outside mandap
          and AV fees, open-flame Havan permits, indoor rain backups, and Jain/satvik kitchen terms — before you commit
          a deposit.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/pricing/#feasibility-plan"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#c5a059] px-6 py-2.5 text-center text-sm font-bold !text-[#1f1f1f] no-underline transition hover:bg-[#d6b36d]"
          >
            Audit My Resort Proposals ($300) →
          </Link>
          <Link
            href="/schedule/?from=blog-bottom-resort"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/60 px-6 py-2.5 text-center text-sm font-semibold !text-white no-underline transition hover:bg-white/10"
          >
            Book Free 30-Minute Consultation
          </Link>
          <Link
            href="/resort-contract-checklist/"
            className="text-xs font-semibold !text-[#e8cf9d] underline underline-offset-4"
          >
            Free 12-Point Contract Checklist →
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section
      aria-label="India wedding outfit sourcing tiers"
      data-blog-conversion-box="sourcing"
      className="mt-10 rounded-2xl border border-[#7a6841] bg-[#f4eee4] p-7 text-[#1f1f1f] sm:p-9"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6841]">
        India Sourcing From $150
      </p>
      <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#1f1f1f] sm:text-3xl">
        Skip overpriced US boutiques—shop live in India with written sizing &amp; shipping support
      </h3>
      <p className="mt-3 text-sm leading-6 text-[#4d403a] sm:text-base sm:leading-7">
        Start with flat-fee <strong>$150 Groom Outfit Sourcing</strong> or{" "}
        <strong>$200 Bridal Lehenga Sourcing</strong> (+ free jewelry recommendations), or step up to{" "}
        <strong>$799 Guided Family Sourcing</strong> and <strong>$2,499 Full Bridal Concierge</strong>. Products, stitching,
        shipping, and U.S./Canada import duties are separate.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={STRIPE_GROOM_150_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#7a6841] px-5 py-2.5 text-center text-sm font-semibold text-white no-underline transition hover:bg-[#5e4a40]"
        >
          Start $150 Groom Sourcing
        </a>
        <a
          href={STRIPE_BRIDAL_200_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#1f1f1f] px-5 py-2.5 text-center text-sm font-semibold text-white no-underline transition hover:opacity-90"
        >
          Start $200 Bridal Lehenga
        </a>
        <Link
          href="/pricing/#india-sourcing"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#7a6841] bg-white px-5 py-2.5 text-center text-sm font-semibold text-[#7a6841] no-underline transition hover:bg-[#7a6841] hover:text-white"
        >
          Compare All Tiers ($150–$2,499)
        </Link>
        <Link
          href="/schedule/?from=blog-bottom-sourcing"
          className="text-sm font-semibold text-[#7a6841] underline underline-offset-4"
        >
          Free 30-Min Consultation
        </Link>
      </div>
    </section>
  )
}

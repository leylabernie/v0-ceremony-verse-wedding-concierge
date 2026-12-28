"use client"

import Link from "next/link"
import { AlertTriangle, CheckCircle2 } from "lucide-react"
import { trackEvent } from "@/lib/analytics"
import {
  buildPlanningCalloutContent,
  type PlanningCalloutInput,
} from "@/lib/dynamic-planning-callout"

interface DynamicPlanningCalloutProps extends PlanningCalloutInput {
  className?: string
}

/**
 * Ungated dynamic CRO callout rendered directly on tool results screens.
 * Uses Mini's transparent, no-hype voice and never requires an email address.
 */
export function DynamicPlanningCallout({
  tool,
  guestCount,
  eldersTraveling,
  hasHavan,
  hasBaraat,
  hasOutdoorEvents,
  dietaryNeeds,
  className = "",
}: DynamicPlanningCalloutProps) {
  const content = buildPlanningCalloutContent({
    tool,
    guestCount,
    eldersTraveling,
    hasHavan,
    hasBaraat,
    hasOutdoorEvents,
    dietaryNeeds,
  })

  const feasibilityHref = `/pricing/?from=${tool}-callout-feasibility`
  const consultationHref = `/schedule/?from=${tool}-callout-consultation`

  const handleCtaClick = (nextStep: "feasibility_plan" | "free_consultation") => {
    trackEvent("calculator_cta_click", {
      calculator_name: tool,
      source: `${tool}-callout`,
      placement: "dynamic_callout",
      next_step: nextStep,
      has_100_plus_guests: guestCount !== null && guestCount >= 100,
      checklist_item_count: content.items.length,
    })
  }

  return (
    <aside
      aria-live="polite"
      data-dynamic-callout={tool}
      className={`rounded-2xl border-2 border-[#c5a059] bg-[#f4eee4] p-6 text-left text-[#1f1f1f] sm:p-7 ${className}`.trim()}
    >
      <div className="flex items-start gap-3">
        {content.items.some((item) => item.id === "room-block-fees") ? (
          <AlertTriangle aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#7a6841]" />
        ) : (
          <CheckCircle2 aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#7a6841]" />
        )}
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">
            {content.eyebrow}
          </p>
          <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#1f1f1f]">
            {content.heading}
          </h3>
          <p className="mt-2 text-sm leading-6 text-[#4d403a]">{content.intro}</p>

          {content.items.length > 0 ? (
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {content.items.map((item) => (
                <li
                  key={item.id}
                  data-callout-item={item.id}
                  className="rounded-xl border border-[#d9cfbf] bg-white p-4"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7a6841]">
                    {item.category}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#1f1f1f]">{item.title}</p>
                  <p className="mt-1.5 text-xs leading-5 text-[#4d403a]">{item.detail}</p>
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href={feasibilityHref}
              onClick={() => handleCtaClick("feasibility_plan")}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#7a6841] px-6 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[#5e4a40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7a6841] focus-visible:ring-offset-2"
            >
              See the $300 Feasibility &amp; Action Plan
            </Link>
            <Link
              href={consultationHref}
              onClick={() => handleCtaClick("free_consultation")}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#7a6841] bg-white px-6 py-2.5 text-center text-sm font-semibold text-[#7a6841] transition hover:bg-[#7a6841] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7a6841] focus-visible:ring-offset-2"
            >
              Book Free 30-Minute Consultation
            </Link>
          </div>

          <p className="mt-3 text-xs leading-5 text-[#5e4a40]">
            No email required to view this checklist. The 30-minute consultation is free with no
            contract. The $300 Feasibility &amp; Action Plan is a separate written review — credited
            toward an eligible destination-planning contract signed within 30 days of delivery.
          </p>
        </div>
      </div>
    </aside>
  )
}

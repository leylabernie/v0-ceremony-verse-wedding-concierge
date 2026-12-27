"use client"

/**
 * A CTA link on a reel page that reports which reel it came from.
 *
 * The on-screen reel CTA sends people to a tool or a guide; the banner on
 * the same page sends them to a conversation. Both are leads of different
 * quality, so the team needs to be able to tell them apart. The banner
 * already carries `from=reel-<id>` in the schedule URL, which is captured
 * as first-touch attribution. This link reports the tool click with the
 * same reel id, so the two can be compared.
 */

import Link from "next/link"
import type { ReactNode } from "react"
import { captureEvent } from "@/lib/analytics"

export type ReelCtaLinkProps = {
  reelId: string
  reelTopic: string
  href: string
  className?: string
  children: ReactNode
}

export function ReelCtaLink({
  reelId,
  reelTopic,
  href,
  className,
  children,
}: ReelCtaLinkProps) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() =>
        captureEvent({
          name: "reel_engagement",
          properties: { reel_id: reelId, reel_topic: reelTopic, action: "tool_click" },
        })
      }
    >
      {children}
    </Link>
  )
}

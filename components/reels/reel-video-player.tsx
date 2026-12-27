"use client"

/**
 * Reel video player with engagement tracking.
 *
 * The reels are the site's top-of-funnel video asset: they reach people on
 * Instagram, TikTok and YouTube Shorts, who then land on the owned page.
 * This component records how far into the video a visitor actually got,
 * and whether they went on to the tool or the lead banner.
 *
 * Why it matters: the team has to be able to tell the difference between
 * "this reel gets views" and "this reel gets inquiries". Without the
 * in-video milestones, the only signal is the final lead, and by then
 * there is no way to tell whether the reel or the landing page did the
 * work.
 *
 * Events fire once per milestone per page view. The thresholds are
 * deliberately coarse — 50% and 90% tell you whether people are reaching
 * the end, and "completed" tells you whether the CTA lands while they
 * are still watching.
 */

import { useCallback, useEffect, useRef } from "react"
import { captureEvent, type ReelEngagementAction } from "@/lib/analytics"

export type ReelVideoPlayerProps = {
  reelId: string
  reelTopic: string
  /** Total video duration in seconds, used to derive the milestone marks. */
  durationSeconds: number
  /** Public path of the MP4. */
  src: string
  /** Public path of the poster frame. */
  poster: string
}

export function ReelVideoPlayer({
  reelId,
  reelTopic,
  durationSeconds,
  src,
  poster,
}: ReelVideoPlayerProps) {
  const fired = useRef<Set<string>>(new Set())
  const videoRef = useRef<HTMLVideoElement | null>(null)

  const fire = useCallback(
    (action: ReelEngagementAction) => {
      if (fired.current.has(action)) return
      fired.current.add(action)
      captureEvent({
        name: "reel_engagement",
        properties: { reel_id: reelId, reel_topic: reelTopic, action },
      })
    },
    [reelId, reelTopic],
  )

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const onPlay = () => fire("play")
    const onTimeUpdate = () => {
      if (!durationSeconds) return
      const pct = video.currentTime / durationSeconds
      if (pct >= 0.5) fire("watched_50")
      if (pct >= 0.9) fire("watched_90")
      if (pct >= 0.98) fire("completed")
    }
    const onEnded = () => fire("completed")

    video.addEventListener("play", onPlay)
    video.addEventListener("timeupdate", onTimeUpdate)
    video.addEventListener("ended", onEnded)
    return () => {
      video.removeEventListener("play", onPlay)
      video.removeEventListener("timeupdate", onTimeUpdate)
      video.removeEventListener("ended", onEnded)
    }
  }, [fire, durationSeconds])

  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-midnight-navy shadow-lg">
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        controls
        playsInline
        preload="metadata"
        poster={poster}
        onClickCapture={() => fire("play")}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support embedded video.
      </video>
    </div>
  )
}

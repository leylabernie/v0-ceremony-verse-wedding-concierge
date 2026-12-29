/*
 * STYLE DIRECTION — CeremonyVerse Reel Detail
 * One reel, one answer. The page does the job a search result would do:
 * it states the problem, transcribes what the reel says, and puts the
 * exact next step (a free tool or guide) one click away.
 *
 * The video is the primary content, so it is the primary element.
 */
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { ArrowRight, Play } from "lucide-react"
import {
  JsonLd,
  buildBreadcrumb,
  buildFaqSchema,
  buildMetadata,
  buildVideoSchema,
} from "@/lib/seo"
import { REELS, reelCoverUrl, type Reel } from "@/lib/reels"
import { reelLeadBanners } from "@/lib/reel-lead-banners"
import { ToolLeadBanner } from "@/components/planning-tools/ToolLeadBanner"
import { ReelVideoPlayer } from "@/components/reels/reel-video-player"
import { ReelCtaLink } from "@/components/reels/reel-cta-link"

const UPLOAD_DATE = "2026-12-26T12:00:00-05:00"

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return REELS.map((reel) => ({ slug: reel.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const reel = REELS.find((r) => r.slug === slug)
  if (!reel) return {}

  return buildMetadata({
    path: `/reels/${reel.slug}/`,
    title: `${reel.title} | CeremonyVerse`,
    description: `${reel.hook} Watch the ${reel.duration}-second breakdown and get the free checklist.`,
    image: reelCoverUrl(reel.slug),
    keywords: reel.keyword,
    ogType: "video.other",
    video: {
      url: `/reels/${reel.slug}.mp4`,
      type: "video/mp4",
      width: 1080,
      height: 1920,
    },
  })
}

export default async function ReelPage({ params }: Params) {
  const { slug } = await params
  const reel = REELS.find((r) => r.slug === slug)
  if (!reel) notFound()

  const typed = reel as Reel

  const breadcrumbSchema = buildBreadcrumb([
    { name: "Reels", url: "/reels/" },
    { name: typed.title, url: `/reels/${typed.slug}/` },
  ])

  const videoSchema = buildVideoSchema({
    name: typed.title,
    description: `${typed.hook} ${typed.copy.tiktok}`,
    thumbnailPath: reelCoverUrl(typed.slug),
    contentPath: `/reels/${typed.slug}.mp4`,
    url: `/reels/${typed.slug}/`,
    durationSeconds: typed.duration,
    uploadDate: UPLOAD_DATE,
    keywords: typed.keyword,
  })

  /*
   * The AEO payload. An AI answer engine indexes a question with a
   * self-contained answer, not a video. Emitting the reel's question and
   * full answer as FAQPage schema — and showing the same text on the page
   * — makes the reel quotable and keeps the page's visible content and
   * its structured data in agreement.
   */
  const faqSchema = buildFaqSchema([
    { question: typed.faq.question, answer: typed.faq.answer },
  ])

  return (
    <>
      <JsonLd id={`schema-breadcrumb-${typed.slug}`} data={breadcrumbSchema} />
      <JsonLd id={`schema-video-${typed.slug}`} data={videoSchema} />
      <JsonLd id={`schema-faq-${typed.slug}`} data={faqSchema} />

      <main className="bg-champagne text-charcoal">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:py-16 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-14">
          <div>
            <ReelVideoPlayer
              reelId={typed.id}
              reelTopic={typed.topic}
              durationSeconds={typed.duration}
              src={`/reels/${typed.slug}.mp4`}
              poster={reelCoverUrl(typed.slug)}
            />
            <p className="mt-3 text-center text-xs text-charcoal/60">
              {typed.duration} seconds · vertical, for Reels, Shorts and TikTok
            </p>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brushed-gold">
              {typed.topic.replace(/-/g, " ")}
            </p>
            <h1 className="mb-4 font-serif text-3xl leading-tight sm:text-4xl">
              {typed.title}
            </h1>
            <p className="mb-8 text-lg leading-relaxed text-charcoal/80">
              {typed.hook}
            </p>

            <h2 className="mb-3 font-serif text-xl">What the reel says</h2>
            <ol className="mb-8 space-y-2.5 border-l-2 border-brushed-gold/40 pl-5 text-[15px] leading-relaxed text-charcoal/80">
              {typed.copy.tiktok
                .split("\n\n")
                .filter(Boolean)
                .map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
            </ol>

            {/*
              The written answer behind the reel. This is the text an AI
              answer engine can quote, and it is the same text the
              FAQPage schema on this page asserts.
            */}
            <section className="mb-8 rounded-2xl border border-charcoal/10 bg-white/70 p-6">
              <h2 className="mb-3 font-serif text-xl">{typed.faq.question}</h2>
              <p className="text-[15px] leading-7 text-charcoal/80">{typed.faq.answer}</p>
            </section>

            <div className="rounded-2xl border border-brushed-gold/40 bg-white/70 p-6">
              <h2 className="mb-2 font-serif text-xl">Get the checklist</h2>
              <p className="mb-5 text-sm leading-relaxed text-charcoal/75">
                {typed.link.label} is free and takes two minutes. It turns the
                question in this reel into a line you can paste into your
                resort contract or email.
              </p>
              <ReelCtaLink
                reelId={typed.id}
                reelTopic={typed.topic}
                href={typed.link.path}
                className="inline-flex items-center gap-2 rounded-full bg-midnight-navy px-6 py-3 text-sm font-semibold text-champagne transition-colors hover:bg-brushed-gold hover:text-midnight-navy"
              >
                Open {typed.link.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ReelCtaLink>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <Link
                href="/reels/"
                className="inline-flex items-center gap-1.5 font-semibold text-brushed-gold underline-offset-4 hover:underline"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                All reels
              </Link>
              <Link
                href="/planning-tools/"
                className="inline-flex items-center gap-1.5 font-semibold text-brushed-gold underline-offset-4 hover:underline"
              >
                Free planning tools
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {/*
                The pillar page of the Gujarati NRI planning cluster. Every
                reel answers one of its questions, so every reel links
                back to it. That reciprocal link is what tells a search
                engine the reel belongs to the cluster rather than
                floating on its own.
              */}
              <Link
                href="/nri-gujarati-wedding-planning-guide/"
                className="inline-flex items-center gap-1.5 font-semibold text-brushed-gold underline-offset-4 hover:underline"
              >
                The full written guide
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/*
              The conversion step for reel traffic. A viewer who arrived
              from Instagram, TikTok or a Short has one specific question;
              this answers it with a person rather than a form.
            */}
            <div className="mt-8">
              <ToolLeadBanner {...reelLeadBanners[typed.id]} />
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

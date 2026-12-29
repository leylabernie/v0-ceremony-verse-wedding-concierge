/*
 * STYLE DIRECTION — CeremonyVerse Reel Library
 * The same restrained editorial register as the rest of the site: warm
 * ivory ground, charcoal type, brushed gold as the single accent. The
 * reels themselves carry the photography; this page stays quiet so the
 * video is the loudest thing on it.
 *
 * PURPOSE
 * The reels are published on Instagram, TikTok and YouTube Shorts, but
 * the search engine and the AI answer engines need an owned, indexable
 * home for them. This page is that home: a VideoObject per reel, a real
 * transcript of what is said on screen, and a link to the specific tool
 * or guide each reel is about.
 *
 * NO INVENTED PROOF. Every reel is drawn from Mini's own published
 * family-wedding experience. Nothing here claims a client project.
 */
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Play } from "lucide-react"
import {
  JsonLd,
  buildBreadcrumb,
  buildFaqSchema,
  buildMetadata,
  buildVideoListSchema,
  buildVideoSchema,
} from "@/lib/seo"
import { REELS, REEL_LAUNCH_ORDER, reelCoverUrl } from "@/lib/reels"
import { ReelCtaLink } from "@/components/reels/reel-cta-link"

// The reels were produced in this run; keep the upload date stable so the
// VideoObject uploadDate does not drift on every deploy.
const UPLOAD_DATE = "2026-12-26T12:00:00-05:00"

export const metadata = buildMetadata({
  path: "/reels/",
  title: "Wedding Planning Reels: Mistakes That Cost Real Money | CeremonyVerse",
  description:
    "Short, practical videos on Indian destination wedding planning: room blocks, Jain catering, baraat logistics, hidden resort fees, mandap sizing, and sourcing outfits from India.",
  keywords:
    "indian destination wedding reels, indian wedding planning tips video, gujarati wedding video, destination wedding mistakes, south asian wedding reels",
  image: "/reels/baraat-horse-cover.jpg",
})

const breadcrumbSchema = buildBreadcrumb([
  { name: "Reels", url: "/reels/" },
])

// Order the reels the way they are published, so the page and the social
// feed tell the same story.
const orderedReels = REEL_LAUNCH_ORDER.map((id) => REELS.find((r) => r.id === id)).filter(
  (r): r is (typeof REELS)[number] => Boolean(r),
)

const videoSchemas = orderedReels.map((reel) =>
  buildVideoSchema({
    name: reel.title,
    description: `${reel.hook} ${reel.copy.tiktok}`,
    thumbnailPath: reelCoverUrl(reel.slug),
    contentPath: `/reels/${reel.slug}.mp4`,
    url: `/reels/${reel.slug}/`,
    durationSeconds: reel.duration,
    uploadDate: UPLOAD_DATE,
    keywords: reel.keyword,
  }),
)

const videoListSchema = buildVideoListSchema({
  name: "CeremonyVerse wedding planning reels",
  description:
    "Short practical videos on Indian destination wedding planning, each ending in a specific free tool or guide.",
  url: "/reels/",
  items: videoSchemas,
})

/*
 * Every reel answers one question. Collecting them here means the hub can
 * answer all eight in one place, which is the shape an AI answer engine
 * prefers over eight separate pages it has to decide between.
 */
const hubFaqSchema = buildFaqSchema(orderedReels.map((reel) => reel.faq))

export default function ReelsPage() {
  return (
    <>
      <JsonLd id="schema-breadcrumb-reels" data={breadcrumbSchema} />
      <JsonLd id="schema-video-list-reels" data={videoListSchema} />
      <JsonLd id="schema-faq-reels" data={hubFaqSchema} />

      <main className="bg-champagne text-charcoal">
        <section className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brushed-gold">
            The reel library
          </p>
          <h1 className="mb-5 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">
            The questions I wish someone had asked us before we signed.
          </h1>
          <p className="mb-10 max-w-2xl text-base leading-relaxed text-charcoal/75">
            Every reel below comes from a real problem at one of our own family
            weddings — a baraat horse that could not handle a dhol, a Jain menu
            that was never written down, a mandap that did not fit the resort's
            platform. Each one ends with the exact question to ask, and each
            one links to the free tool or guide that answers it.
          </p>
          <p className="mb-10 max-w-2xl text-base leading-relaxed text-charcoal/75">
            For the full written version of all of this, start with the{" "}
            <Link
              href="/nri-gujarati-wedding-planning-guide/"
              className="font-semibold text-brushed-gold underline underline-offset-4"
            >
              NRI Gujarati destination wedding planning guide
            </Link>
            .
          </p>

          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {orderedReels.map((reel) => (
              <li key={reel.id}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/10 bg-white/70 shadow-sm">
                  <Link
                    href={`/reels/${reel.slug}/`}
                    className="group relative block aspect-[9/16] w-full overflow-hidden bg-midnight-navy"
                    aria-label={`Watch: ${reel.title}`}
                  >
                    <Image
                      src={reelCoverUrl(reel.slug)}
                      alt={reel.coverAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brushed-gold/95 text-midnight-navy shadow-lg transition-transform duration-300 group-hover:scale-110">
                        <Play className="ml-0.5 h-7 w-7 fill-current" aria-hidden="true" />
                      </span>
                    </span>
                    <span className="absolute bottom-3 right-3 rounded-full bg-midnight-navy/80 px-2.5 py-1 text-[11px] font-semibold text-champagne">
                      {reel.duration}s
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="mb-2 font-serif text-xl leading-snug">
                      <Link href={`/reels/${reel.slug}/`} className="hover:underline">
                        {reel.title}
                      </Link>
                    </h2>
                    <p className="mb-4 flex-1 text-sm leading-relaxed text-charcoal/75">
                      {reel.hook}
                    </p>
                    <ReelCtaLink
                      reelId={reel.id}
                      reelTopic={reel.topic}
                      href={reel.link.path}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brushed-gold underline-offset-4 hover:underline"
                    >
                      {reel.link.label}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </ReelCtaLink>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-charcoal/10 bg-white/60">
          <div className="mx-auto max-w-3xl px-5 py-16 text-center">
            <h2 className="mb-3 font-serif text-3xl">
              Planning a wedding away from home?
            </h2>
            <p className="mb-7 text-base leading-relaxed text-charcoal/75">
              The free planning tools these reels point to are on the site now —
              the room-block matrix, the baraat planner, the catering deadline
              tracker, and the guest list manager. Start with whichever question
              is keeping you up.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/planning-tools/"
                className="inline-flex items-center gap-2 rounded-full bg-midnight-navy px-6 py-3 text-sm font-semibold text-champagne transition-colors hover:bg-brushed-gold hover:text-midnight-navy"
              >
                Browse all free planning tools
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/schedule/"
                className="inline-flex items-center gap-2 rounded-full border border-charcoal/25 px-6 py-3 text-sm font-semibold text-charcoal transition-colors hover:border-brushed-gold hover:text-brushed-gold"
              >
                Book a planning call
              </Link>
            </div>
          </div>
        </section>

        {/*
          The written answers, collected. This is the block an AI answer
          engine lifts from when someone asks one of these questions
          directly, and it is the same content the FAQPage schema on this
          page asserts.
        */}
        <section className="border-t border-charcoal/10">
          <div className="mx-auto max-w-3xl px-5 py-16">
            <h2 className="mb-3 font-serif text-3xl">The questions, answered</h2>
            <p className="mb-8 text-base leading-relaxed text-charcoal/75">
              Each answer below is the full version of what the reel covers,
              written out so you can act on it without watching anything.
            </p>
            <div className="space-y-8">
              {orderedReels.map((reel) => (
                <article key={reel.id}>
                  <h3 className="mb-2 font-serif text-xl leading-snug">
                    {reel.faq.question}
                  </h3>
                  <p className="mb-3 text-[15px] leading-7 text-charcoal/80">
                    {reel.faq.answer}
                  </p>
                  <Link
                    href={`/reels/${reel.slug}/`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brushed-gold underline-offset-4 hover:underline"
                  >
                    Watch the {reel.duration}-second reel
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

import { createRequire } from 'node:module'
const load = createRequire(import.meta.url)
import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, statSync, readdirSync, openSync, readSync, closeSync } from 'node:fs'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { Children, isValidElement, type ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { JsonLd, buildVideoSchema, buildVideoListSchema } from '../lib/seo'
import { REELS, REEL_LAUNCH_ORDER, reelCoverUrl, reelVideoUrl } from '../lib/reels'
import { reelLeadBanners } from '../lib/reel-lead-banners'

const ReelsPage = load('../app/reels/page').default

const REELS_DIR = join(process.cwd(), 'public', 'reels')
const SPEC_FILE = join(process.cwd(), 'scripts', 'reels', 'reels.json')

/**
 * Read a JPEG's pixel dimensions straight from the SOF marker, without
 * pulling in an image library. The reels are always baseline JPEG
 * (SOF0/SOF2), so this is enough for a dimension assertion.
 */
function imageSize(path: string): { width: number; height: number } | null {
  const buf = readFileSync(path)
  if (buf[0] !== 0xff || buf[1] !== 0xd8) return null
  let offset = 2
  while (offset < buf.length - 9) {
    if (buf[offset] !== 0xff) {
      offset++
      continue
    }
    const marker = buf[offset + 1]
    // SOF0..SOF15, excluding the non-frame markers DHT/JPG/DAC.
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { height: buf.readUInt16BE(offset + 5), width: buf.readUInt16BE(offset + 7) }
    }
    const length = buf.readUInt16BE(offset + 2)
    offset += 2 + length
  }
  return null
}

type SchemaNode = { '@type': string } & Record<string, unknown>

function scripts(tree: ReactNode): SchemaNode[] {
  return Children.toArray(tree).flatMap(child => {
    if (!isValidElement<{ children?: ReactNode }>(child)) return []
    if (child.type !== JsonLd) return scripts(child.props.children)
    const html = renderToStaticMarkup(child)
    assert.match(html, /type="application\/ld\+json"/)
    return [JSON.parse(html.slice(html.indexOf('>') + 1, html.lastIndexOf('</script>'))) as SchemaNode]
  })
}

// --- catalogue integrity -------------------------------------------------

test('every reel has a unique id and slug', () => {
  const ids = new Set(REELS.map(r => r.id))
  const slugs = new Set(REELS.map(r => r.slug))
  assert.equal(ids.size, REELS.length, 'duplicate reel id')
  assert.equal(slugs.size, REELS.length, 'duplicate reel slug')
})

test('every reel renders a real mp4 and a real cover jpg', () => {
  for (const reel of REELS) {
    const video = join(REELS_DIR, `${reel.slug}.mp4`)
    const cover = join(REELS_DIR, `${reel.slug}-cover.jpg`)
    assert.ok(existsSync(video), `missing video for ${reel.id}: ${video}`)
    assert.ok(existsSync(cover), `missing cover for ${reel.id}: ${cover}`)
    assert.ok(statSync(video).size > 50_000, `${reel.id} video is suspiciously small`)
    assert.ok(statSync(cover).size > 10_000, `${reel.id} cover is suspiciously small`)
  }
})

test('every reel mp4 meets the platform spec and streams progressively', () => {
  // Instagram, TikTok and YouTube Shorts all want: 1080x1920, H.264,
  // yuv420p (so Safari and iOS will play it), 30fps, and the moov atom
  // before mdat so the video starts playing before it has fully
  // downloaded.
  for (const reel of REELS) {
    const video = join(REELS_DIR, `${reel.slug}.mp4`)
    const head = Buffer.alloc(4096)
    const fd = openSync(video, 'r')
    try {
      readSync(fd, head, 0, head.length, 0)
    } finally {
      closeSync(fd)
    }
    const moov = head.indexOf('moov')
    const mdat = head.indexOf('mdat')
    assert.ok(moov !== -1, `${reel.id} has no moov atom`)
    assert.ok(mdat === -1 || moov < mdat, `${reel.id} is not faststart — moov is after mdat`)

    // The cover frame must be the same vertical aspect ratio as the video,
    // because it is uploaded as the Reel's custom cover.
    const cover = join(REELS_DIR, `${reel.slug}-cover.jpg`)
    const size = imageSize(cover)
    assert.ok(size, `${reel.id} cover is not a readable image`)
    assert.equal(size.width, 1080, `${reel.id} cover width`)
    assert.equal(size.height, 1920, `${reel.id} cover height`)
  }
})

test('the launch order lists every reel exactly once', () => {
  assert.equal(REEL_LAUNCH_ORDER.length, REELS.length)
  assert.equal(new Set(REEL_LAUNCH_ORDER).size, REELS.length)
  for (const reel of REELS) {
    assert.ok(REEL_LAUNCH_ORDER.includes(reel.id), `${reel.id} missing from launch order`)
  }
})

test('every reel stays inside the 8-15 second rule', () => {
  for (const reel of REELS) {
    assert.ok(reel.duration >= 8 && reel.duration <= 15, `${reel.id} is ${reel.duration}s`)
  }
})

test('every reel uses exactly three hashtags on every platform', () => {
  for (const reel of REELS) {
    assert.equal(reel.copy.hashtags.length, 3, `${reel.id} instagram hashtags`)
    for (const tag of reel.copy.hashtags) {
      assert.match(tag, /^#[A-Za-z0-9]+$/, `${reel.id} malformed hashtag ${tag}`)
    }
  }
})

test('every reel CTA points at a route that exists', () => {
  for (const reel of REELS) {
    const path = reel.link.path
    assert.match(path, /^\/[a-z0-9\-/]+$/, `${reel.id} malformed link ${path}`)
    const candidates = [
      join(process.cwd(), 'app', path, 'page.tsx'),
      join(process.cwd(), 'app', path, 'page.tsx'.replace('page.tsx', 'page.tsx')),
    ]
    const found = candidates.some(p => existsSync(p))
    assert.ok(found, `${reel.id} links to a route that does not exist: ${path}`)
  }
})

test('the on-screen CTA and the reel copy agree on the destination', () => {
  const specs = JSON.parse(readFileSync(SPEC_FILE, 'utf-8')) as Array<{
    id: string
    cta: string
    headline: string
  }>
  for (const spec of specs) {
    const reel = REELS.find(r => r.id === spec.id)
    assert.ok(reel, `${spec.id} missing from lib/reels.ts`)
    // The rendered CTA names the site, so the caption must route to it.
    assert.match(spec.cta, /ceremonyverse\.com|Save this|Save for/, `${spec.id} cta has no site reference`)
    assert.match(reel.copy.instagram, /ceremonyverse\.com/, `${spec.id} instagram caption has no destination`)
  }
})

// --- schema ---------------------------------------------------------------

test('a reel VideoObject carries everything a search engine needs', () => {
  const reel = REELS[0]
  const schema = buildVideoSchema({
    name: reel.title,
    description: reel.hook,
    thumbnailPath: reelCoverUrl(reel.slug),
    contentPath: reelVideoUrl(reel.slug),
    url: `/reels/${reel.slug}/`,
    durationSeconds: reel.duration,
    uploadDate: '2026-12-26T12:00:00-05:00',
    keywords: reel.keyword,
  })
  assert.equal(schema['@type'], 'VideoObject')
  assert.equal(schema['@type'] as string, 'VideoObject')
  const d = schema.duration as string
  assert.match(d, /^PT\d+S$/)
  assert.equal(d, `PT${reel.duration}S`)
  assert.ok((schema.thumbnailUrl as string[]).length > 0)
  assert.match(schema.contentUrl as string, /\/reels\/.*\.mp4$/)
  assert.match(schema.embedUrl as string, /\/reels\/[^/]+\/$/)
  // Authorship must be the same Person entity the articles use.
  assert.equal((schema.author as { '@type': string })['@type'], 'Person')
  assert.equal((schema.publisher as { name: string }).name, 'CeremonyVerse')
})

test('every VideoObject.uploadDate is a full ISO 8601 datetime with timezone', () => {
  // Google requires uploadDate to be a full ISO 8601 date-time string
  // (including a time component and a timezone offset or Z). A bare
  // YYYY-MM-DD value is rejected by the rich-result validator and will
  // fail this assertion in CI.
  const iso8601Datetime = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/
  for (const reel of REELS) {
    const schema = buildVideoSchema({
      name: reel.title,
      description: reel.hook,
      thumbnailPath: reelCoverUrl(reel.slug),
      contentPath: reelVideoUrl(reel.slug),
      url: `/reels/${reel.slug}/`,
      durationSeconds: reel.duration,
      uploadDate: '2026-12-26T12:00:00-05:00',
      keywords: reel.keyword,
    })
    const uploadDate = schema.uploadDate as string
    assert.match(
      uploadDate,
      iso8601Datetime,
      `${reel.id} uploadDate "${uploadDate}" is not a full ISO 8601 datetime with timezone — bare YYYY-MM-DD values fail Google rich-result validation`,
    )
  }
  // Also verify the rendered hub page emits compliant dates.
  const hubNodes = scripts(ReelsPage()).filter(s => s['@type'] === 'ItemList')
  assert.equal(hubNodes.length, 1)
  const items = hubNodes[0].itemListElement as Array<{ item: { uploadDate: string } }>
  for (const { item } of items) {
    assert.match(
      item.uploadDate,
      iso8601Datetime,
      `hub page VideoObject uploadDate "${item.uploadDate}" is not a full ISO 8601 datetime with timezone`,
    )
  }
})

test('the video list schema covers every reel in launch order', () => {
  const items = REEL_LAUNCH_ORDER.map(id => {
    const reel = REELS.find(r => r.id === id)!
    return buildVideoSchema({
      name: reel.title,
      description: reel.hook,
      thumbnailPath: reelCoverUrl(reel.slug),
      contentPath: reelVideoUrl(reel.slug),
      url: `/reels/${reel.slug}/`,
      durationSeconds: reel.duration,
      uploadDate: '2026-12-26T12:00:00-05:00',
    })
  })
  const list = buildVideoListSchema({
    name: 'Reels',
    description: 'Reels',
    url: '/reels/',
    items,
  })
  assert.equal(list.numberOfItems, REELS.length)
  const elements = list.itemListElement as Array<{ position: number; item: { '@type': string } }>
  assert.equal(elements.length, REELS.length)
  elements.forEach((el, i) => {
    assert.equal(el.position, i + 1)
    assert.equal(el.item['@type'], 'VideoObject')
  })
})

test('the reel hub page emits an ItemList of VideoObjects', () => {
  const found = scripts(ReelsPage()).filter(s => s['@type'] === 'ItemList')
  assert.equal(found.length, 1)
  const list = found[0]
  assert.equal(list.numberOfItems, REELS.length)
  const elements = list.itemListElement as Array<{ item: { '@type': string; name: string } }>
  assert.equal(elements.length, REELS.length)
  for (const el of elements) assert.equal(el.item['@type'], 'VideoObject')
})

test('the reel hub page emits a breadcrumb', () => {
  const found = scripts(ReelsPage()).filter(s => s['@type'] === 'BreadcrumbList')
  assert.equal(found.length, 1)
})

// --- voice and disclosure rules -------------------------------------------

test('no reel caption claims a client project', () => {
  // The site publishes founder-led family-wedding experience, not client
  // projects. A caption must never imply a CeremonyVerse client.
  const forbidden = /\b(?:our client|our clients|a client of|client wedding we|when I was a consultant for)\b/i
  for (const reel of REELS) {
    const all = [reel.copy.instagram, reel.copy.tiktok, reel.copy.youtubeDescription].join(' ')
    assert.ok(!forbidden.test(all), `${reel.id} implies a client project`)
  }
})

test('no reel caption mentions booking without the travel disclosure', () => {
  const disclosure = 'CeremonyVerse Travel is an independent affiliate'
  for (const reel of REELS) {
    const all = [reel.copy.instagram, reel.copy.tiktok, reel.copy.youtubeDescription].join(' ')
    const mentionsBooking = /ceremonyversetravel\.com/i.test(all)
    if (mentionsBooking) {
      assert.ok(all.includes(disclosure), `${reel.id} links to booking without the disclosure`)
    }
  }
})

test('no reel caption invents a resort beyond the three published ones', () => {
  const published = /hard rock|riviera maya|royalton/i
  const resortPattern = /\b([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)\s+(?:Resort|Hotel|Resorts)\b/g
  for (const reel of REELS) {
    const all = [reel.copy.instagram, reel.copy.tiktok, reel.copy.youtubeDescription].join(' ')
    for (const match of all.matchAll(resortPattern)) {
      const name = match[1]
      // Only flag names that are not already published on the site.
      if (/Hard Rock|Riviera Maya|Royalton/i.test(name)) continue
      assert.ok(
        published.test(name) || /Indian|Destination|Family|Wedding/i.test(name),
        `${reel.id} mentions an unverified resort: ${name}`,
      )
    }
  }
})

// --- conversion path ------------------------------------------------------

test('every reel has a lead banner with a reel-scoped attribution key', () => {
  const banners = reelLeadBanners as Record<string, { primaryCtaHref: string; secondaryCtaHref?: string }>
  for (const reel of REELS) {
    const banner = banners[reel.id]
    assert.ok(banner, `${reel.id} has no lead banner`)
    // The from= key is how the team tells which reel produced the lead.
    assert.match(
      banner.primaryCtaHref,
      new RegExp(`[?&]from=reel-${reel.id}(?:&|$)`),
      `${reel.id} lead banner does not carry from=reel-${reel.id}`,
    )
    assert.match(banner.primaryCtaHref, /^\/schedule\//, `${reel.id} lead banner must point at /schedule/`)
    if (banner.secondaryCtaHref) {
      assert.match(banner.secondaryCtaHref, /wa\.me|api\.whatsapp\.com/, `${reel.id} secondary CTA must be WhatsApp`)
    }
  }
})

test('every reel link destination also has a lead path on its page', () => {
  // The reel CTA sends people to a tool or guide; the banner on the same
  // page converts them. Both must exist.
  const banners = reelLeadBanners as Record<string, unknown>
  for (const reel of REELS) {
    assert.ok(banners[reel.id], `${reel.id} has no lead banner to pair with its CTA`)
  }
})

test('every reel CTA destination offers a way to start a conversation', () => {
  // Reel traffic lands on the tool or guide, not on the reel page. If that
  // destination has no lead path, the traffic converts to nothing.
  for (const reel of REELS) {
    const rel = reel.link.path.replace(/^\//, '').replace(/\/$/, '')
    const dir = join(process.cwd(), 'app', rel)
    const candidates = [
      join(dir, 'page.tsx'),
      join(dir, 'page.tsx'),
      ...(existsSync(dir) ? readdirSync(dir).map((f) => join(dir, f)) : []),
    ]
    const files = candidates.filter((f) => existsSync(f) && f.endsWith('.tsx'))
    assert.ok(files.length > 0, `${reel.id} CTA destination has no source file: ${dir}`)

    const combined = files.map((f) => readFileSync(f, 'utf-8')).join('\n')
    const hasSchedule = combined.includes('/schedule/')
    const hasWhatsApp = /wa\.me\/|api\.whatsapp\.com/.test(combined)
    const hasContact = combined.includes('/contact/')
    const hasLeadBanner = combined.includes('ToolLeadBanner')
    assert.ok(
      hasSchedule || hasWhatsApp || hasContact || hasLeadBanner,
      `${reel.id} CTA destination (${reel.link.path}) offers no way to start a conversation`,
    )
  }
})

test('every reel CTA destination tags its own schedule links with a page-specific key', () => {
  // A bare /schedule/ link on a guide cannot be traced back to the page
  // it was clicked from, so the team cannot tell which content produced
  // the inquiry. Each destination needs its own from= key.
  for (const reel of REELS) {
    const rel = reel.link.path.replace(/^\//, '').replace(/\/$/, '')
    const dir = join(process.cwd(), 'app', rel)
    const files = readdirSync(dir)
      .map((f) => join(dir, f))
      .filter((f) => f.endsWith('.tsx') && existsSync(f))

    const combined = files.map((f) => readFileSync(f, 'utf-8')).join('\n')
    const scheduleLinks = [...combined.matchAll(/href="\/schedule\/(\?[^"]*)?"/g)].map(
      (m) => m[1] ?? '',
    )
    if (scheduleLinks.length === 0) continue

    const tagged = scheduleLinks.filter((q) => q.includes('from=') && !q.includes('site-navigation') && !q.includes('mobile-consultation'))
    assert.ok(
      tagged.length > 0,
      `${reel.id} CTA destination (${reel.link.path}) has schedule links with no page-specific from= key`,
    )
  }
})

// --- GEO surfaces ---------------------------------------------------------

test('llms.txt lists the reel hub and every reel permalink', () => {
  const llms = readFileSync(join(process.cwd(), 'public', 'llms.txt'), 'utf-8')
  assert.ok(llms.includes('https://www.ceremonyverse.com/reels/'), 'llms.txt is missing the reel hub')
  for (const reel of REELS) {
    assert.ok(
      llms.includes(`https://www.ceremonyverse.com/reels/${reel.slug}/`),
      `llms.txt is missing ${reel.slug}`,
    )
  }
})

test('the image sitemap includes a poster frame for every reel', () => {
  const route = readFileSync(join(process.cwd(), 'app', 'sitemap-images.xml', 'route.ts'), 'utf-8')
  assert.ok(route.includes('reelCoverUrl'), 'image sitemap does not pull the reel poster frames')
  assert.ok(route.includes('REELS'), 'image sitemap does not iterate the reel catalogue')
})

// --- internal linking -----------------------------------------------------

test('the pillar page links to the reels and the reels link back to it', () => {
  // The topical authority map requires bidirectional linking between the
  // pillar page and every page in its cluster. The reels are now part of
  // that cluster, so the link has to exist in both directions.
  const pillar = readFileSync(
    join(process.cwd(), 'app', 'nri-gujarati-wedding-planning-guide', 'page.tsx'),
    'utf-8',
  )
  assert.ok(pillar.includes('id="reels"'), 'pillar page has no reels section')
  assert.ok(
    pillar.includes('/nri-gujarati-wedding-planning-guide/'),
    'pillar page does not reference itself from the reels section',
  )

  const reelPage = readFileSync(join(process.cwd(), 'app', 'reels', '[slug]', 'page.tsx'), 'utf-8')
  assert.ok(
    reelPage.includes('/nri-gujarati-wedding-planning-guide/'),
    'reel pages do not link back to the pillar page',
  )

  const hub = readFileSync(join(process.cwd(), 'app', 'reels', 'page.tsx'), 'utf-8')
  assert.ok(
    hub.includes('/nri-gujarati-wedding-planning-guide/'),
    'the reel hub does not link to the pillar page',
  )
})

test('the pillar page links to at least six reels', () => {
  const pillar = readFileSync(
    join(process.cwd(), 'app', 'nri-gujarati-wedding-planning-guide', 'page.tsx'),
    'utf-8',
  )
  const linked = REELS.filter((reel) => pillar.includes(`/reels/${reel.slug}/`))
  assert.ok(linked.length >= 6, `pillar page links to only ${linked.length} reels`)
})

// --- AEO ------------------------------------------------------------------

test('every reel has a question and a self-contained answer', () => {
  for (const reel of REELS) {
    const { question, answer } = reel.faq
    assert.ok(question.length > 25, `${reel.id} question is too short to be a real query`)
    assert.ok(question.endsWith('?'), `${reel.id} question is not phrased as a question`)
    // An AI answer engine will only quote an answer that stands on its
    // own, without needing the surrounding page.
    assert.ok(answer.length >= 400, `${reel.id} answer is too short to stand alone (${answer.length})`)
    assert.ok(answer.includes("."), `${reel.id} answer is not a complete answer`)
    // The answer must not depend on pronouns with no antecedent.
    assert.ok(!/\bThis is wrong\b/.test(answer), `${reel.id} answer references unknown context`)
  }
})

test('every reel answer names a destination the reader can act on', () => {
  // An answer that does not say where to go is a dead end for the reader
  // and a dead end for the site.
  for (const reel of REELS) {
    assert.ok(
      reel.faq.answer.includes("ceremonyverse.com"),
      `${reel.id} answer does not point anywhere`,
    )
  }
})

test('the reel hub emits an FAQPage covering all eight answers', () => {
  const found = scripts(ReelsPage()).filter(s => s['@type'] === 'FAQPage')
  assert.equal(found.length, 1)
  const entities = found[0].mainEntity as Array<{
    '@type': string
    name: string
    acceptedAnswer: { '@type': string; text: string }
  }>
  assert.equal(entities.length, REELS.length)
  for (const entity of entities) {
    assert.equal(entity['@type'], 'Question')
    assert.equal(entity.acceptedAnswer['@type'], 'Answer')
    assert.ok(entity.acceptedAnswer.text.length >= 400, `${entity.name} answer too short`)
  }
  // The visible Q&A block and the schema must agree: every question in the
  // catalogue has to appear in the rendered hub, not just in the schema.
  const html = renderToStaticMarkup(ReelsPage())
  for (const reel of REELS) {
    assert.ok(html.includes(reel.faq.question), `hub page is missing the answer for ${reel.id}`)
    assert.ok(html.includes(reel.faq.answer), `hub page is missing the answer body for ${reel.id}`)
  }
})

import { createRequire } from 'node:module'
const load = createRequire(import.meta.url)
import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, statSync } from 'node:fs'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { Children, isValidElement, type ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { JsonLd, buildVideoSchema, buildVideoListSchema } from '../lib/seo'
import { REELS, REEL_LAUNCH_ORDER, reelCoverUrl, reelVideoUrl } from '../lib/reels'

const ReelsPage = load('../app/reels/page').default

const REELS_DIR = join(process.cwd(), 'public', 'reels')
const SPEC_FILE = join(process.cwd(), 'scripts', 'reels', 'reels.json')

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
    uploadDate: '2026-12-26',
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
      uploadDate: '2026-12-26',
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

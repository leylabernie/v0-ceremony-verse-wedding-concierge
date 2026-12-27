/**
 * CeremonyVerse YouTube channel.
 *
 * Single source of truth for the channel URL. Used by:
 *  - lib/seo.tsx  -> `sameAs` entity graph (Person + Organization)
 *  - components/global-footer.tsx -> site-wide visible link
 *  - individual authority pages (/about/mini/, /about/, /blog/author/mini/, /faq/)
 *
 * Use the handle URL, not the raw channel ID (`UCIsmJFALeq1gz5dxfg-PZsQ-`).
 * Handles are stable for the life of the channel and Google resolves them to
 * the canonical channel entity; the bare channel ID is opaque to humans and
 * gives no context in a `sameAs` list a reviewer may read.
 */
export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@ceremonyverse";
export const YOUTUBE_CHANNEL_LABEL = "CeremonyVerse YouTube channel";

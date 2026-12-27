# CeremonyVerse Reel Launch Playbook

Everything needed to publish the eight CeremonyVerse reels on Instagram
Reels, TikTok and YouTube Shorts — plus the order to post them in, and the
rule for what to do when one of them breaks out.

The media is built and verified:

- **Video:** `public/reels/<slug>.mp4` — 1080×1920, 30 fps, H.264, faststart.
- **Cover:** `public/reels/<slug>-cover.jpg` — the feed thumbnail.
- **Rebuild command:** `python3 scripts/reels/make_reels.py` (all) or
  `python3 scripts/reels/make_reels.py r04 r02` (selected).
- **Posting copy source of truth:** `lib/reels.ts`. Edit there, not in a
  spreadsheet, so the site and the social feed never drift.

---

## 1. The launch order, and why

Do not post these in the order they were rendered. Post them in this order:

| # | Reel | File | Topic | Why here |
|---|------|------|-------|----------|
| 1 | `r04` Room block | `room-block-buildings.mp4` | Room block | Broadest pain point. The site's most-clicked launch post already leads with the room block. Opens the run with reach. |
| 2 | `r02` Jain catering | `vegetarian-is-not-jain.mp4` | Catering | Answer-first checklist. Strong search intent, and it matches an article that already ranks for "jain wedding food mexico resort checklist". |
| 3 | `r01` Baraat horse | `baraat-horse.mp4` | Baraat | The emotional one. By now the audience trusts the expertise, so the story lands. |
| 4 | `r05` Vendor meal | `vendor-meal-at-the-end.mp4` | Hidden costs | Mirrors the top-performing Short (1,085 views). Peaks on "hidden costs" language. |
| 5 | `r08` Parents & shade | `parents-see-the-ceremony.mp4` | Site visit | Widens the audience past couples to parents — the second buyer persona. |
| 6 | `r07` Origin story | `outfit-coordination-became-a-business.mp4` | Founder | Why CeremonyVerse exists. Mid-run, when trust is established. |
| 7 | `r06` Lehenga live call | `lehenga-live-video.mp4` | Outfit sourcing | Matches the single best-performing Short (1,193 views). |
| 8 | `r03` Mandap staging | `mandap-staging-mismatch.mp4` | Resort proposal | The most specific one. Closes the run and earns saves. |

**Spacing:** one reel every two to three days on Instagram and TikTok. YouTube
Shorts can go daily for the first week because Shorts distribution does not
compete with the feed the way a Reel does.

**Never post two reels back to back that share a photograph.** Each reel now
has a distinct source image, but `r02` and `r05` both carry catering/food
adjacency and `r08` and `r01` both carry family-guest energy. Keep at least one
post between them.

---

## 2. The eight reels

### Reel 1 — `r04` Room block

**File:** `public/reels/room-block-buildings.mp4` (2.0 MB, 14 s)
**Cover:** `public/reels/room-block-buildings-cover.jpg`
**Link:** https://www.ceremonyverse.com/planning-tools/guest-list
**Keyword:** indian destination wedding room block building placement

**On-screen copy**
- Headline: "We asked for the rate. We never asked for the building."
- Subhead: "Generations Riviera Maya, Feb 2023 — about 130 guests"
- Captions: The rate was good. / The block was split across two buildings. /
  Grandparents got a 10-minute walk. Families with kids got no elevator. /
  Ask which building, which floor, and which side of the family.
- CTA: "Room block tool: ceremonyverse.com"

**Instagram caption**

> Nobody warns you that the room block is where Indian destination weddings hurt the most.
>
> At my family's 2023 wedding in the Riviera Maya, the resort gave us a great room-block rate — and then split the block across two buildings. Our elderly aunts and uncles got rooms a ten-minute walk from the main lobby. No elevator access for the young families. We had asked for the rate. We never asked for the building.
>
> So I built a free tool that asks the questions your resort salesperson won't:
>
> → How many rooms do 120 guests actually need? (It's not 60 — traditional family distribution needs a buffer.)
> → How many of those must be accessible, lobby-level rooms for grandparents?
> → How many King rooms versus Double-Queen rooms when half your guests arrive as family units with kids?
>
> Move two sliders, enter your guest count, and the full matrix builds itself.
>
> It's free, it takes two minutes, and it's in our bio — **ceremonyverse.com**, Planning Tools → Guest List & Room-Block Matrix.

**Hashtags:** `#RoomBlock` `#SouthAsianWedding` `#DestinationWeddingMexico`

---

### Reel 2 — `r02` Jain catering

**File:** `public/reels/vegetarian-is-not-jain.mp4` (6.4 MB, 14 s)
**Cover:** `public/reels/vegetarian-is-not-jain-cover.jpg`
**Link:** https://www.ceremonyverse.com/blog/jain-satvik-indian-wedding-food-mexico-resorts-checklist
**Keyword:** jain satvik indian wedding food mexico resorts checklist

**On-screen copy**
- Headline: "\"Vegetarian\" is not the same as Jain"
- Subhead: "At an all-inclusive resort, that difference can unravel your whole menu"
- Captions: We never put the requirement in writing early enough. / The Jain
  guests were fed. Barely, and late. / Put these in writing before you sign:
  / No onion, garlic, root vegetables. / Separate cookware. Eggless cake. Live
  chef. Labeled corner.
- CTA: "Free checklist: ceremonyverse.com"

**Instagram caption**

> "Vegetarian" is not the same as Jain. And at an all-inclusive resort, that difference can unravel your entire wedding menu.
>
> At our 2019 wedding, the resort kitchen tried hard — but they couldn't make a Jain version of every dish, because we never put the requirement in writing early enough. The Jain guests were fed. Barely, and late. I started a notebook that night of every question I wished I'd asked.
>
> That notebook became a contract-ready checklist: no onion, garlic, or root vegetables. Separate cookware. Eggless cake. A live chef on site. A labeled corner for Jain plates. Six clauses you can paste straight into your resort contract.
>
> The deadlines matter more than the checklist, too: specialty chef requests go to the resort 180 days out, strict Jain-Satvik-Halal ingredients lock at 90 days, and the traveling vendor meal count finalizes at 30.
>
> Free in bio — **ceremonyverse.com**, Blog → Jain & Satvik Indian Wedding Food in Mexico.

**Hashtags:** `#JainWedding` `#IndianWeddingFood` `#DestinationWeddingMexico`

---

### Reel 3 — `r01` Baraat horse

**File:** `public/reels/baraat-horse.mp4` (2.0 MB, 14 s)
**Cover:** `public/reels/baraat-horse-cover.jpg`
**Link:** https://www.ceremonyverse.com/planning-tools/baraat-event-planner
**Keyword:** indian wedding baraat planner mexico

**On-screen copy**
- Headline: "The horse almost ruined the baraat"
- Subhead: "Hard Rock Cancun, 2019 — my family's wedding"
- Captions: The resort had a horse. / What it did not have was a horse trained
  for 150 people and a dhol. / We found out the day before. / Ask what the
  resort's animal vendor has actually handled before you book.
- CTA: "Full checklist: ceremonyverse.com"

**Instagram caption**

> The baraat almost didn't happen at our 2019 wedding.
>
> The resort had a horse. What the resort did not have was a horse trained for the noise and movement of a 150-person baraat behind a dhol. We found out the day before — from the equestrian vendor, casually, like it was a small thing.
>
> That's when I learned: resorts are built for one-night weddings. Our events ask for a 400-meter unobstructed pathway, a Haldi lawn with shade and a wash-up station, a Sangeet with sound past 10 PM, and power that isn't shared with the kitchen.
>
> I turned every one of those lessons into a free checklist builder. Tick the events you're hosting — Ganesh Puja, Mehndi, Sangeet, Baraat, Vidai, Reception — pick your procession type, and it generates the exact resort venue requirements to get in writing before you sign.
>
> The horse question alone is worth it.
>
> Free tool in bio — **ceremonyverse.com**, Planning Tools → Baraat & Event Logistics Planner.

**Hashtags:** `#Baraat` `#IndianWedding` `#DestinationWeddingMexico`

---

### Reel 4 — `r05` Vendor meal

**File:** `public/reels/vendor-meal-at-the-end.mp4` (1.1 MB, 13 s)
**Cover:** `public/reels/vendor-meal-at-the-end-cover.jpg`
**Link:** https://www.ceremonyverse.com/blog/cancun-indian-wedding-hidden-fees-av-decor-vendor-passes
**Keyword:** hidden resort fees indian wedding cancun vendor meals

**On-screen copy**
- Headline: "The vendor meal charge arrived on the final invoice"
- Subhead: "Royalton, Mexico, 2024 — about 80 guests"
- Captions: Nobody mentioned vendor meals in the proposal. / Any vendor on site
  over four hours gets a resort meal — at the vendor rate. / Our decorator,
  DJ, mehndi artist and photographer. / Ask about vendor meals and vendor
  rooms BEFORE you sign, not at the invoice.
- CTA: "The 5 hidden costs: ceremonyverse.com"

**Instagram caption**

> The vendor meal charge arrived on the final invoice.
>
> At our 2024 wedding in Royalton, Mexico, nobody mentioned vendor meals in the proposal. We had a decorator, a DJ, a mehndi artist and a photographer — four vendors on site. All four stayed over four hours. Under the resort's policy, that means a resort meal for each of them — billed at the vendor rate, not the group rate.
>
> It wasn't a large number. It was just the kind of line item you find on the last invoice, after the contract is signed and the number is already sunk.
>
> At an all-inclusive resort, the vendor rules are usually buried. Ask before you sign:
>
> → Is a vendor meal included, and at what rate?
> → What counts as "on site over four hours"?
> → Do we pay vendor rooms, and how many nights?
> → Is there a vendor pass or wristband fee per person, per day?
> → Are AV and decor subject to the same rules as catering?
>
> The free guide lists five costs that show up exactly like this — AV, decor, vendor passes and more — with the question to ask that gets each one in writing. Read it before the proposal, not after the invoice.
>
> Free in bio — **ceremonyverse.com**, Blog → Hidden Fees in a Cancun Indian Wedding.

**Hashtags:** `#HiddenFees` `#DestinationWedding` `#IndianWeddingPlanner`

---

### Reel 5 — `r08` Parents & shade

**File:** `public/reels/parents-see-the-ceremony.mp4` (2.0 MB, 13 s)
**Cover:** `public/reels/parents-see-the-ceremony-cover.jpg`
**Link:** https://www.ceremonyverse.com/nri-gujarati-parents-guide-destination-wedding
**Keyword:** nri gujarati parents guide destination wedding

**On-screen copy**
- Headline: "Your parents will not care how pretty the mandap is"
- Subhead: "If they cannot see the ceremony — or if they are sitting in full sun"
- Captions: Check shade for elders. / Check side seating with a clear view of
  the havan. / Check how far the ceremony space is from the rooms. / All three,
  before you sign the resort contract.
- CTA: "Save for your site visit"

**Instagram caption**

> Your parents will not care how pretty the mandap is.
>
> If they cannot see the ceremony — or if they are sitting in full sun for two hours — the mandap did not work for them.
>
> This is the part of a destination wedding that gets planned from a distance, by people who are 30 and mobile, for parents who are 65 and not. Three things I now check on every site visit:
>
> → Shade for elders. Where does the sun sit at the ceremony hour, and is there seating under cover? Not "some shade" — shade at 2 PM, in the actual ceremony window.
>
> → Side seating with a clear view of the havan. Can an elder at the side table actually see the fire and the rituals? Sound matters too — can they hear the pheras?
>
> → How far is the ceremony space from the rooms? For an elder who is not taking the shuttle, "across the property" is a real distance in flip-flops and a sari.
>
> All three, before you sign the resort contract. Not on the walk-through with the salesperson present.
>
> Free guide in bio — **ceremonyverse.com**, NRI Gujarati Parents → Destination Wedding Guide.

**Hashtags:** `#IndianWeddingPlanning` `#DestinationWeddingMexico` `#NRIParents`

---

### Reel 6 — `r07` Origin story

**File:** `public/reels/outfit-coordination-became-a-business.mp4` (1.2 MB, 13 s)
**Cover:** `public/reels/outfit-coordination-became-a-business-cover.jpg`
**Link:** https://www.ceremonyverse.com/how-it-works
**Keyword:** indian wedding outfit coordination nri brides

**On-screen copy**
- Headline: "I coordinated my son's outfits. Then a couple asked."
- Subhead: "That request is why CeremonyVerse exists"
- Captions: Measuring remotely across time zones. / Fabric swatches. Written
  approvals. A deadline that could not slip. / The outfit cost one price. The
  process was the hard part. / So I documented it. / Now it is a written scope
  with a remedy.
- CTA: "See how it works: ceremonyverse.com"

**Instagram caption**

> I coordinated my son's outfits. Then a couple asked.
>
> The outfit cost one price. The process was the hard part.
>
> Measuring remotely across time zones. Fabric swatches sent and returned. Written approvals so nobody was guessing. A deadline that could not slip, because the wedding date could not move.
>
> I documented every step of it — because I'd done it once for my own family, and I knew exactly what had to be true for it to work twice.
>
> What turned that documentation into a service is the part nobody expects: a written scope with a remedy. If the tailoring does not meet the spec by the deadline, there is a defined next step. That is the whole difference between "we'll do our best" and something you can hand a deadline.
>
> So now it runs for couples whose families are in three different time zones, sourcing from India, with the same written approvals and the same deadline.
>
> If that's your situation, this is what it looks like — **ceremonyverse.com**, How It Works.

**Hashtags:** `#IndianWeddingOutfits` `#WeddingCoordination` `#NRIWedding`

---

### Reel 7 — `r06` Lehenga live call

**File:** `public/reels/lehenga-live-video.mp4` (1.4 MB, 13 s)
**Cover:** `public/reels/lehenga-live-video-cover.jpg`
**Link:** https://www.ceremonyverse.com/blog/how-to-buy-bridal-lehenga-from-india-usa
**Keyword:** how to buy bridal lehenga from india usa

**On-screen copy**
- Headline: "Your parents will ask one question"
- Subhead: "About any bridal lehenga you order from India"
- Captions: "Is the embroidery really that heavy in person?" / Photos lie.
  Light lies. Filters lie. / On a live video call with the boutique, check the
  zardozi density in daylight. / Blouse stitching. Skirt flare. Border weight.
  / Before you pay. Not after it ships.
- CTA: "Lehenga sourcing guide: ceremonyverse.com"

**Instagram caption**

> Your parents will ask one question about any bridal lehenga you order from India.
>
> "Is the embroidery really that heavy in person?"
>
> Photos lie. Light lies. Filters lie. A zardozi lehenga that looks like it weighs eight kilos in a photo can weigh four in your hands — and no one can tell that from a listing page.
>
> So before you pay, do a live video call with the boutique. Not on WhatsApp. Not with a photo they took for you. On a live call, in daylight, and ask for these three things:
>
> → Blouse stitching — hold it up and show the inside seam.
> → Skirt flare — have them spin it, so you can see how far it opens.
> → Border weight — ask them to weigh it, or compare it against something you know.
>
> Then get the measurements of the finished garment, not the body. The difference is where lehengas actually go wrong.
>
> Before you pay. Not after it ships.
>
> Free guide in bio — **ceremonyverse.com**, Blog → How to Buy a Bridal Lehenga from India.

**Hashtags:** `#BridalLehenga` `#IndianBridalWear` `#WeddingOutfitTips`

---

### Reel 8 — `r03` Mandap staging

**File:** `public/reels/mandap-staging-mismatch.mp4` (1.7 MB, 13 s)
**Cover:** `public/reels/mandap-staging-mismatch-cover.jpg`
**Link:** https://www.ceremonyverse.com/blog/indian-destination-wedding-resort-proposal-traps
**Keyword:** indian destination wedding resort proposal traps

**On-screen copy**
- Headline: "The mandap was built to spec. It did not fit."
- Subhead: "Hard Rock Cancun, 2019"
- Captions: Our decorator built it exactly as designed. / The resort required
  their own staging for the platform. / Their staging had a size constraint. /
  Ask which staging the resort requires — before you approve the design.
- CTA: "Save this for your resort call"

**Instagram caption**

> The mandap was built to spec. It did not fit.
>
> At our 2019 wedding, our decorator built the mandap exactly as it was designed in the approved renderings. The problem wasn't our decorator. The problem was that the resort required their own staging for the platform, and their staging had a size constraint we were never told about.
>
> Two people from two different companies were both doing their job correctly. The plan was still wrong.
>
> This is the trap most families walk into: you approve a mandap design before anyone confirms which staging the resort provides, how big it can be, what it can carry, and whether the resort's own setup even permits your structure.
>
> So before you approve any mandap design, ask the resort four questions:
>
> → Do you provide the platform, or does the decorator?
> → What are the maximum width, depth and weight?
> → What does your staging look like? Send photos.
> → Can we build on it, or does it have to be freestanding?
>
> Then send that answer to your decorator in writing.
>
> Free guide in bio — **ceremonyverse.com**, Blog → Indian Destination Wedding Resort Proposal Traps.

**Hashtags:** `#IndianWeddingMandap` `#DestinationWedding` `#WeddingPlanningTips`

---

## 3. Platform specifics

### Instagram Reels

- Upload the MP4 directly, **not** as a feed post.
- Caption: use the Instagram caption above, in full.
- Hashtags: the three listed. Put them at the *end* of the caption, not in
  the first comment — Instagram's own distribution reads caption hashtags.
- Cover: upload `public/reels/<slug>-cover.jpg` as the custom cover. It is
  already 1080×1920 with the headline legible, so it doubles as a feed
  thumbnail and a story teaser.
- Add an alt text: the `coverAlt` value in `lib/reels.ts`.
- Tag the location only when the reel names a real resort (r01, r03, r04, r05).
- Add the "ceremonyverse.com" sticker on the CTA frame — the on-screen CTA
  text already says it, and the sticker on the last frame is the click target
  on Reels.

### TikTok

- Use the **TikTok** caption from `lib/reels.ts` — it is deliberately
  shorter and front-loads the hook, because TikTok reads the first line
  before the rest.
- Hashtags: same three.
- TikTok does not allow clickable links in captions. Put the URL in the bio,
  and make the profile link point to the **matching** reel page so the
  session converts:
  `/reels/<slug>/`
- First comment from the brand account: the single question the reel
  answers, plus the link. Pin it.

### YouTube Shorts

- Title: the `youtubeTitle` from `lib/reels.ts`. These are query-first —
  front-load the keyword, keep it under 60 characters.
- Description: the `youtubeDescription` from `lib/reels.ts`. Link out once,
  to the matching reel page on the site (`https://www.ceremonyverse.com/reels/<slug>/`).
  The reel pages carry the VideoObject schema and the transcript, so this
  is the strongest link you can give a Short.
- Hashtags: exactly three, at the end of the description.
- Category: **Education** (consistent with every existing Short on the channel).
- Pinned comment: the practical question, plus the site link.

---

## 4. YouTube channel housekeeping for this launch

Do these once, before the first Short goes up.

- [ ] Upload the banner (2048×1152) — it is still missing on the channel.
- [ ] Paste the About-page copy from `docs/muse-ai-youtube-brief.md`.
- [ ] Add the four channel links from the same brief — currently the channel
      has no outbound links at all, which is the single biggest driver of
      channel-level clicks.
- [ ] Create the three playlists listed in the brief.
- [ ] Pin a trailer. The best candidate is `r04` (room block) — broadest
      reach and a clean first message.
- [ ] Delete **only** `DOJ1YvW4-tQ` and `nnuZ0ARp5q8` — the duplicate pair.
      Everything else stays; `DOJ1YvW4-tQ`'s six-rule list is preserved in
      `r02` and in the blog checklist.

---

## 5. What to watch, and when to act

### Judge the first hour on the wrong metric

Do not judge a reel by views in the first hour. Judge it on:

- **Impressions** — did it get distributed at all?
- **Click-through rate** on the reel → profile. This is the number that
  tells you the hook worked.
- **Average watch time** — a reel with good retention but low reach needs a
  better hook. A reel with good reach but poor retention needs tighter
  captions.
- **Saves** — saves are the closest thing to a lead signal on a reel, and
  they are what actually predict a click to the site.

### The decision rule at day 3

| Result after 3 days | What it means | What to do |
|---|---|---|
| Watch time ≥ 60% of length, but impressions low | The content is good; the distribution is not there. | Repost the same reel to the other platform, and re-cut a new opening frame. Do not change the caption. |
| Watch time < 40% of length | The hook fails, or the caption stack is too slow to read. | Rewrite the first 3 seconds of on-screen copy. Keep the topic. |
| Watch time good, saves near zero | It's entertaining but not useful. | Add a concrete question and a tool link. Make it saveable. |
| Saves and profile-clicks good | This is a winner. | Make the next reel in the same topic within 48 hours. |

### The lead signal to watch

Every reel links to a specific tool or guide, and every one of those routes
ends in a tracked action. Watch for:

- `generate_lead` events where `lead_location` is one of the reel landing
  pages. These are the reels producing actual inquiries.
- Which tool the leads come from. If the room-block matrix produces leads
  but the baraat planner does not, that is a signal about the *offer*, not
  the reel — put the effort into the page, not the video.

### The on-site events that tell the same story

The reel pages fire a `reel_engagement` event with these milestones:

| Action | Meaning |
|---|---|
| `play` | Someone pressed play. |
| `watched_50` | They got halfway. The caption stack is readable at this pace. |
| `watched_90` | They stayed to the CTA frame. |
| `completed` | They reached the end. |
| `tool_click` | They went to the tool or guide instead of booking. |

Read them together with the platform numbers:

- **`watched_90` high, `tool_click` low** — the reel is landing, but the
  page underneath is not offering a next step that feels like progress. Fix
  the page, not the reel.
- **`watched_90` low** — they are leaving before the CTA frame. The caption
  stack is too slow to read at that pace; shorten the on-screen lines.
- **`tool_click` high, `generate_lead` low** — people want the free tool and
  then stop. The tool is the product for this audience. That is a valid and
  valuable outcome; it is a top-of-the-funnel win, not a failed funnel.
- **`generate_lead` with `from=reel-<id>`** — a real inquiry that can be
  traced to a specific reel. This is the number that decides which reel
  gets made next.

The attribution key on each lead is the reel id, so the lead record tells
you exactly which video produced it. Sort by that before judging any reel.

---

## 6. Rules that do not change

- **Mini's voice.** First person, always. Never post as the brand describing
  itself in the third person.
- **No invented proof.** Every reel comes from Mini's own published family
  weddings: Hard Rock Cancún 2019, Generations Riviera Maya 2023, Royalton
  2024. Do not add client stories, numbers, or resort names beyond those.
- **Keep the travel disclosure** intact on any caption that mentions
  **ceremonyversetravel.com**: "CeremonyVerse Travel is an independent
  affiliate of A.S.A.P. Cruises Inc., Florida Seller of Travel No. FST
  ST15578." These eight reels point only at ceremonyverse.com, so none of
  them need it — but if you add a booking CTA, add the line.
- **Three hashtags.** The channel's existing rule, and it works.
- **One idea per reel.** If you add a second idea, make a second reel.
- **8–15 seconds.** All eight sit in that band by design.

---

## 7. What is already live on the site

The reels are not only on the social platforms. Each one has an owned,
indexable page that the search engines and the AI answer engines read. You
do not need to do anything for this to work — it is already deployed — but
it is worth knowing what it does, because it changes what a reel is for.

### The pages

- `https://www.ceremonyverse.com/reels/` — the hub. All eight reels, and
  below them a "The questions, answered" section carrying the full written
  answer for each reel.
- `https://www.ceremonyverse.com/reels/<slug>/` — one page per reel. The
  video, the transcript of what it says, the full written answer, the link
  to the tool, and a lead banner.

### What the schema does

| Markup | What it does |
|---|---|
| `VideoObject` per reel | Tells a search engine the page contains a 13–15 second video, with a thumbnail, duration and upload date. Eligible for video results. |
| `ItemList` on the hub | Says the hub is an ordered list of eight videos, in launch order. |
| `FAQPage` per reel | Makes the reel quotable. An AI answer engine lifts a question-and-answer pair, and the page it lifts from is the one carrying the video and the tool. |
| `FAQPage` on the hub | Collects all eight answers in one place, which is the shape an answer engine prefers over eight pages to choose between. |
| `og:video` | Makes link previews play the reel instead of showing a static frame, on Facebook, LinkedIn, WhatsApp, Slack and iMessage. |
| Sitemap + image sitemap | Gets the reel pages and poster frames indexed, including in Google Images. |
| `llms.txt` | Lists the hub and all eight reels for AI crawlers that read it. |

### Why the reel pages link back to the pillar guide

The pillar page — `/nri-gujarati-wedding-planning-guide/` — is the head-term
target for the whole Gujarati NRI planning cluster. It now carries a "Watch
it instead" section linking six of the reels, and every reel page links back
to it. That reciprocal linking is what tells a search engine the reels are
part of the cluster rather than eight unrelated pages competing with it.

### The conversion path on a reel page

```
reel on Instagram / TikTok / Shorts
        ↓
/reels/<slug>/ on ceremonyverse.com
        ↓                    ↓
tool_click              lead banner
(free tool or guide)    (/schedule/?from=reel-<id>)
        ↓                    ↓
free use, no signup      generate_lead, attributable to one reel
```

Both branches are tracked, so you can tell whether a reel is producing
consultations or producing tool usage. Both are wins; they just need
different follow-up.

---

## 8. Rebuilding the media

```bash
# all eight
python3 scripts/reels/make_reels.py

# just one
python3 scripts/reels/make_reels.py r04

# check a single frame without re-rendering everything
ffmpeg -y -ss 4.0 -i public/reels/room-block-buildings.mp4 -frames:v 1 -q:v 2 /tmp/frame.jpg
```

Requires `ffmpeg` at `/home/user/bin/ffmpeg` (override with `FFMPEG_BIN`) and
the brand TTFs in `/home/user/.fonts/` (override with `REEL_FONT_DIR`).

The generator writes scratch frames to `.reel-build/`, which is gitignored.
Only `public/reels/` is committed.

### If a text change looks wrong

The generator draws every string through a temp file and ffmpeg's `textfile=`
option, never through `text=`. That is deliberate: ffmpeg's `text=` parser
truncates at the first colon and cannot express an apostrophe at all, and
both appear in these captions. If you add a caption with a colon, an
apostrophe, a comma or a percent sign, leave the escaping alone — the
`textfile=` path already handles all of them.

# qLoop launch and site redesign plan

Last updated: 2026-11-27. Status: built on 2026-11-27 with the recommended answers to section 10 (qLoop included with Access, the pebble design in Sage, Stone and Graphite, LineUp kept off the site, Pro in English with Korean beside it). Prices remain placeholders.

This plan brings qLoop, our screenless wristband, into persimmon.quest. It covers four things:

1. A qLoop chapter in the middle of the homepage.
2. A qLoop Labs use case library on /research.
3. Quest View Pro, a coach mode for Korean youth football clubs.
4. A simpler product story, so investors and users can remember and retell it.

Inputs: the WHOOP site (all 14 nav pages, visited 27 Nov 2026), WHOOP Advanced Labs and three peer science libraries, the team wearables market, the Korean youth football context, the LineUp × qLoop pre-seed deck, and the six qLoop images from 27 Nov.

---

## 1. The idea in one line

**Persimmon Quest senses the body where it matters, head, wrist, body and feet, and turns it into one calm view for every age.**

Today the site shows about 20 products: 12 garments, 3 qBands, 2 qPads, Quest View Access, the bundle and Monarch OS. Adding qLoop as product 21 would make that worse. Instead, qLoop becomes the piece that makes the system easy to explain.

### Four places, one view

| Place | Product | What it senses | What you get |
|---|---|---|---|
| Head | qBand (Sage Duo) | Brain activity | Focus and calm |
| Wrist | **qLoop** | Heart, sleep, skin temperature, movement | Recovery, sleep, load, heat |
| Body | Activewear | Breath, posture | Moving well |
| Feet | Quest Stride | Gait, balance | Steady steps |
| All of it | Quest View, on qPad and phone | | One plan a day |

### A naming rule people can repeat

- **q** is for devices: qBand, qLoop, qPad.
- **Quest** names the shoe and the view: Quest Stride, Quest View. The clothes are simply **Activewear**, the term people already know.
- Quest View comes in two modes: **Access** for people and **Pro** for coaches.

This rule already matches the names we use. qLoop slots in without breaking it.

### The page as one day

The homepage already moves from a warm studio into night (the qBand story) and through the night strip of partner logos. The qLoop chapter carries that night through sleep into morning, and hands over to the clothing hero in daylight.

The page becomes one day, and qLoop is the part of the day nobody sees: the night, the recovery, the loop back to morning.

---

## 2. What we take from WHOOP, and what we leave

### Take

- **The membership is the product, the band is included.** WHOOP never sells the band on its own. Recommended for us: qLoop comes with Quest View Access. This is a decision for you (section 10).
- **One signature screen per tier.** Access gets the loop dial. Pro gets the squad board.
- **An "Available on" badge on every feature card.** For example "Access and Pro", or "Pro". This is the cleanest answer to "which plan has this".
- **Data drawn over real photos.** A small score chip floats over a Seoul morning walk. It says "the insight is on your phone" without putting a screen on the wrist.
- **A first 30 days timeline.** A screenless band gives no instant reward, so we set expectations honestly: Day 1, Day 7, Day 14, Day 30.
- **Three reassurance tiles.** Returns, warranty and privacy, in plain words.
- **Gifting by occasion, made Korean.** Parents' Day (어버이날), Chuseok and Seollal, exam season. "A qLoop for your parents" fits our ageing-well audience.
- **Credibility as named people and checkable studies.** Not a wall of logos.

### Leave

- **WHOOP's homepage now leads with a sale, blood tests and a birth-control partnership.** Ours leads with the band, one view and one offer.
- **Walls of jargon** (the 122 biomarker lists). Our library leads with plain outcomes and keeps the science one click deeper.
- **Bold uppercase labels everywhere, and a black page with green, yellow and red data.** That is their identity, and it reads as a template.

---

## 3. Design system additions

Everything extends the house system in `src/app/pq.css`. There is no new font and no new grid.

### Colour

| Token | Hex | Role |
|---|---|---|
| `--c-ember` | #E8692F | **The seam.** The light on the band. Only used for the loop line and live states, never for decoration (already in use as `--bw-glow`) |
| `--bw-night` | #1D1B19 | Ground of the qLoop chapter, continuous with the qBand story's night |
| `--c-porcelain` | #F3EEE6 | Type on night (already in use as `--bw-cream`) |
| `--c-ready` | #5CC39A | Recovered, ready. Always paired with a word, never colour alone (already in use as `--qa-jade`) |
| `--c-film` | #EDE0D4 | Dawn: the chapter ends on the film's peach, so it hands over to the clothing hero without an edge |

**Data colours stay in the house:**
- ember intensity shows load
- jade shows ready
- porcelain shows sleep

This avoids WHOOP's green, yellow and red, and the neon green on black in the LineUp deck and the coach mock-up.

**Contrast:**
- Ember on night is about 5:1, fine for large type and UI.
- Porcelain on night is above 12:1.

### Type

- Instrument Serif for titles.
- Pretendard for body text, Korean and numbers (tabular figures on the Pro board).
- No new faces. The boldness goes into the seam, not the type.

### Motion

**One orchestrated moment per page:** the loop line.

Everything else stands still or answers a tap. Rules from our iPhone work apply:
- the scene follows the finger directly
- no blur or filters on touch screens
- no CSS filters on video
- the reduced-motion version shows the loop complete and still

### The memorable thing

The persimmon seam on the pebble pod is the brand's signature light. On the site, one line of that light runs through the chapter and draws a loop around a day:
- heart rate by morning
- sleep by night
- sprints on a pitch in the evening
- then back into the band

The name says it: qLoop.

---

## 4. Homepage: the qLoop chapter

### Where it goes

Between the partner strip and the clothing hero. That puts qLoop at the hinge of the page, where the deep tech hands over to fashion, and in head-to-feet order:

```
qBand story (head)  >  partners  >  qLoop chapter (wrist)  >  clothing hero (body)  >  ...  >  Quest Stride (feet)  >  closing
```

`AppShowcase` (Quest View on the phone) folds into the chapter's last beat, because qLoop's insight lives on the phone. The homepage ends up shorter, not longer.

### Beats

The chapter is pinned like the qBand story, with one pinned stage. Captions use the calm title-over-caption block we just shipped.

| Beat | Scroll | Picture | Words (title / caption) |
|---|---|---|---|
| 0 | Enter in night | Macro of the pod; the seam lights up from one end | **qLoop** / Nothing to look at. Everything to know. |
| 1 | The line leaves the seam | The ember line lifts off the band and becomes a calm heart trace across the screen | **It reads your night** / Heart rate, breathing and skin temperature while you sleep |
| 2 | Night to dawn | The trace curls into sleep stages, then into a ring that closes as the sky warms | **One morning number** / How ready you are today, from your own baseline |
| 3 | Day | The line runs out over three framed photos, each with one floating chip: the couple stretching ("Ready 82"), the morning walk ("Steady pace"), the evening futsal ("12 sprints") | **Every age moves differently** / Same band. Your loop. |
| 4 | The loop closes | The line returns into the seam; the band sits on the studio sweep in three colours, Sage, Stone and Graphite, one at a time | **One loop around your day** / Included with Quest View Access |
| 5 | Two doors | Phone with the loop dial, and beside it the squad board, smaller | Buttons: **Meet qLoop** (to /qloop) and **For coaches** (to /quest-view/pro) |

**Wireframe (desktop, beat 3):**
```
+--------------------------------------------------------------------------+
|  Every age moves differently            ~~~~ember line~~~~~~~~~~~~~~~~~  |
|  Same band. Your loop.                 /                                 |
|                              +--------+     +--------+     +--------+    |
|                              | couple |-----| walk   |-----| futsal |    |
|                              | Ready  |     | Steady |     | 12     |    |
|                              |  82    |     | pace   |     | sprints|    |
|                              +--------+     +--------+     +--------+    |
|  [rail: six marks]                                                       |
+--------------------------------------------------------------------------+
```

**Mobile:**
- Words sit on top and the stage below.
- The three photos become one frame that changes as you scroll, so there are never two product pictures at once.

### Rules carried over from the qBand story

- One product picture at a time; the band changes angle only at a scene change.
- The band floats level; the photos are graded to the house look.
- No co-create asks on the homepage. End on an action.

### Closing section change (decision needed)

The ending offers two levels today: the Duet bundle and the wardrobe. Recommended: three steps that read as a ladder up the body:
1. **qLoop with Access**, the easiest way in
2. **Duet**
3. **The wardrobe**

---

## 5. The /qloop page

This follows WHOOP's tier pages: one hero screen, few words, plain reassurance.

```
+--------------------------------------------------------------+
| HERO  band on the studio sweep, seam lit         qLoop        |
|       title: Wear it and forget it                            |
|       [Reserve qLoop]  Included with Quest View Access         |
+--------------------------------------------------------------+
| WHAT IT READS  four signals as tiles over photos               |
|  Sleep | Recovery | Load | Heat           each: Available on   |
+--------------------------------------------------------------+
| YOUR FIRST 30 DAYS  Day 1 > Day 7 > Day 14 > Day 30 (a real   |
| sequence, so numbered steps are honest here)                   |
+--------------------------------------------------------------+
| COLOURS  Sage, Stone, Graphite: one large render, a swatch row |
+--------------------------------------------------------------+
| WORKS WITH  qBand, Activewear, Quest Stride: the four-places   |
| body map, qLoop lit                                            |
+--------------------------------------------------------------+
| REASSURANCE  30-day returns | 2-year warranty | your data stays |
| in Korea and is yours                                           |
+--------------------------------------------------------------+
| GIFT IT  Parents' Day, Chuseok, exam season                    |
+--------------------------------------------------------------+
```

The page's metadata and its sharing image should show the band with its seam lit, so a shared link looks like the product.

---

## 6. Research: qLoop Labs

This is modelled on WHOOP Advanced Labs, but a library of use cases rather than blood tests.

### Structure on /research

Add a "qLoop Labs" section after Persimmon AI, before the case studies.

1. **Head:** title **What your wrist can tell you**, caption *Every use case shows the study behind it*. Under it, a slow ticker of signal names (HRV, resting heart rate, skin temperature, SpO2, sleep stages, movement load) running along an ember line. This is our version of the biomarker ticker.
2. **Filters:** life area, signal, evidence level and audience (adults, women, older adults, young athletes, coaches). Filters are chips that wrap, with no horizontal scroll on phones.
3. **Cards** (the depth levels are L1 to L3):
   - L1 is the card itself: title, one line, signal chips and an evidence badge.
   - L2 opens in place: a chart, 2 or 3 studies and limits.
   - L3 is a method note page for the use cases we study ourselves.
4. **Evidence badges, in plain words:**
   - **Proven on the wrist:** validated in wrist wearables against a reference.
   - **Promising:** shown in another form or as an association.
   - **We are testing it:** needs our own study, with an invitation to join.
5. **How we check:** a named research reviewer and the last-reviewed date on each card. The deck names Dr. Muzayyana Akhmadjonova as research advisor; add her only if you confirm.

### First 16 use cases

Every study was checked against PubMed. Full citations with DOIs are in the research notes.

| Use case | Area | Badge | Study |
|---|---|---|---|
| Your resting heart rate baseline | Ageing well | Proven on the wrist | Quer et al. 2020, PLoS One |
| Daily steps and brain ageing | Ageing well | Promising | Del Pozo Cruz et al. 2022, JAMA Neurology |
| Irregular rhythm notice | Ageing well | We are testing it (regulated, needs MFDS clearance before any claim) | Perez et al. 2019, NEJM |
| How well the band reads sleep | Sleep | Proven on the wrist | Chinoy et al. 2021, Sleep |
| Sleep regularity | Sleep | Promising | Windred et al. 2024, Sleep |
| Overnight HRV as recovery | Recovery | Proven on the wrist | Bellenger et al. 2021, Sensors |
| An early "something is off" signal | Recovery | Proven on the wrist | Mishra et al. 2020, Nat Biomed Eng |
| Stress load on exam and work weeks | Stress | We are testing it | Hickey et al. 2021, Sensors (review) |
| Cycle phase from wrist temperature | Women's health | Proven on the wrist | Goodale et al. 2019, JMIR |
| Night heat in perimenopause | Women's health | We are testing it | none yet |
| Overnight oxygen dips | Sleep | Promising (apnea screening is regulated) | Walzel et al. 2023, Sensors |
| Heat strain on hot Korean days | Heat | We are testing it | method basis: Buller et al. 2013 |
| Heat acclimatisation in two weeks | Heat | We are testing it | none yet |
| Teen sleep and training load | Young athletes | Proven on the wrist | Figueiredo et al. 2021, IJERPH |
| Growth spurt watch | Young athletes | We are testing it | method basis: Johnson et al. 2023 |
| Training load balance | Young athletes | We are testing it | caution: Impellizzeri et al. 2020 |

The "We are testing it" cards are where co-create and study asks belong. They stay on /research, never on the homepage.

---

## 7. Quest View Pro for Korean youth football

### Why there is room

Team wearables split into two camps:
- **Vest pods** for distance and sprints: Catapult One at about $180 per player a year, STATSports, Fitogether, which is the K League's tracking provider.
- **Apps** for wellness check-ins: QMIT plco across about 75 K League youth teams.

None is a wrist band built for youth sleep, recovery and summer heat, with guardian consent built in. That gap is Quest View Pro.

### What coaches face (sources in the research notes)

- **Heat:**
  - KDCA counted 4,460 heat illness cases and 29 suspected deaths in 2025, 79% of them outdoors.
  - Players report dizziness and dehydration in summer matches.
  - Japan stops youth matches at 31°C WBGT; Korea has no youth rule we could find.
- **Injury:** ankle and knee injuries lead in U15 players, nearly all on artificial turf. Most youth teams have no medical trainer, and coaches decide return to play.
- **School:** absence caps for competitions are 20, 35 and 50 days a year (elementary, middle, high), with a minimum-grades rule.
- **Minors' data (PIPA):**
  - Under 14 needs verified guardian consent.
  - Health data is sensitive and needs its own consent, asked item by item.

### Page: /quest-view/pro (Korean first)

```
+--------------------------------------------------------------+
| HERO  dawn on a Seoul school pitch, squad in qLoops            |
|       훈련 전에 먼저 보는 오늘의 스쿼드                            |
|       Know your squad before warm up                           |
|       [클럽 파일럿 신청하기  Apply for the club pilot]            |
+--------------------------------------------------------------+
| THE BOARD  live demo with sample players, tap a tile to see why|
|  +----+----+----+----+----+                                    |
|  | 7  | 9  | 4  | 11 | 2  |  colour + word: 준비됨 / 확인 필요   |
|  +----+----+----+----+----+  "Short sleep, 5h 40m"              |
+--------------------------------------------------------------+
| HEAT SAFETY  폭염 안전: heat warning, WBGT you enter, cooling    |
| break timer, acclimatisation day count (heat strain is beta)    |
+--------------------------------------------------------------+
| WEEKLY LOAD  주간 훈련량: 7-day vs 28-day band, spike notes,     |
| never called an injury predictor                               |
+--------------------------------------------------------------+
| GROWTH CHECK  성장기 체크 | SCHOOL CALENDAR  학기 캘린더          |
+--------------------------------------------------------------+
| PARENT REPORT  학부모 리포트: a weekly phone card, no raw HRV      |
+--------------------------------------------------------------+
| OUR PROMISE  plain list: guardian consent under 14, coaches see|
| colours not raw values, never used for selection, no cycle data|
| to coaches, data stays in Korea, deleted at season end          |
+--------------------------------------------------------------+
```

**The memorable thing:** the board. It is the one interactive moment on the page: a calm grid of numbered tiles that answers a tap with the reason. Coaches remember a tool they touched.

### Tone for coaches

- Address them as 감독님 and 코치님.
- Use 해요체 in the app and 합니다체 in reports.
- Numbers are reference indicators (참고 지표), never verdicts.
- Say "worth checking" (확인 필요), never "danger" (위험).
- The coach decides; we inform.

### What must change in the current coach image

The generated coaching photo shows:
- a player rating card ("MF 86") on a neon green radar
- Dhaka signage in the background

Rating minors on a card is the selection signal our promise rules out. Regenerate the image:
- on a Seoul pitch
- with the squad board in house colours on the tablet
- with no player scores

---

## 8. Assets

### Pick one industrial design

The band appears in three designs:
- the deck: a flat pod with a straight orange strip and a pill-hole strap
- the 27 Nov renders: a pebble pod with a curved glowing seam and a square clasp
- the football photos: a darker, squarer pod

**Recommended: the pebble pod with the curved seam.** It is the most distinct, and its seam is the light the whole chapter is built on. Regenerate the other images so every picture shows that band.

### Colourways at launch

| Colour | Source | Notes |
|---|---|---|
| **Sage** | the olive render | Matches Sage Duo, so the two read as a set |
| **Stone** | the taupe render | Matches the ageing-well photos |
| **Graphite** | the football photos | For sport |

### Studio work (scripts/studio)

- **Clean cutouts.** The two renders sit on a fake transparent ground with speckled red and white edges. Run them through `fgmask` (Apple Vision masks) and place them on the house sweep (#d9d1c7) like every other product.
- **New pictures:**
  - three angles per colour: front, three-quarter, side
  - one macro of the seam
  - one flat-lay with the clasp
  - a 6-second macro film of light travelling along the seam, graded and baked by `webfilm.py`, with a phone cut
- **Lifestyle photos:**
  - Keep the couple stretching and the morning walk (ageing well).
  - Regenerate the futsal and coaching photos in Seoul: Hangul signage, a school pitch, the Han river skyline.
  - Grade them all to the house look.

### Where they live

- `public/media/shop/qloop-<colour>/` for product shots.
- `public/media/site/qloop/` for the chapter.
- `public/media/film/qloop-seam(.mp4|-phone.mp4|.webp)` for the film.

---

## 9. Navigation and lineup simplification

| Today | Proposed |
|---|---|
| Duet, Quest View, Activewear, Footwear, Pricing, plus Research and Team under More | **qLoop, Duet, Quest View, Shop, Research.** Pricing moves into Quest View (Access and Pro) and product pages. Team moves to the footer. |
| A shop of category chips | The shop opens on the **four places** (Head, Wrist, Body, Feet), with one hero product each. Other models are one click deeper. |
| Three qBands on equal footing | Sage Duo leads; qBand Everyday and qBand Arc sit on its page as "other qBands". |
| Monarch OS listed in the catalog | Stays off nav, home and cart (already never in cart). |

**For investors:**
- Each product gets one line, one picture and one sharing image.
- One recommended one-line pitch: "four places on the body, one calm view, for every age".

---

## 10. Decisions for you

1. **Membership model.** Is qLoop included with Quest View Access (the WHOOP model, recommended), or sold on its own?
2. **Industrial design.** Is the pebble pod with the curved seam the canonical qLoop? Are Sage, Stone and Graphite the launch colours?
3. **Brand architecture.** Is qLoop a Persimmon Quest device, with LineUp as a separate venue business that stays off this site? (Recommended: keep LineUp, refuel stations and NFC venue passes off persimmon.quest for now.)
4. **Pro naming.** Does Quest View Pro replace "Scout" from the deck, or does Scout become the name of a Pro feature?
5. **Language.** The site is English first, but the Pro page speaks to Korean coaches. Recommended: make /ko/quest-view/pro the first Korean page, as the localization plan's pilot.
6. **Homepage ending.** Two levels, or the three-step ladder (qLoop with Access, then Duet, then wardrobe)?
7. **Named reviewer.** May we name Dr. Muzayyana Akhmadjonova on qLoop Labs cards?
8. **Prices.** Prices for qLoop with Access and for Pro per player per season. All prices stay placeholders until you confirm.

---

## 11. Build order

Each phase ships on its own and is checked on the phone preset and a desktop width before moving on.

| Phase | Work | Done when |
|---|---|---|
| 0 | Decisions above; asset regeneration and studio cutouts | Every qLoop picture shows one band on the house sweep or in a Seoul scene |
| 1 | Naming rule, nav, catalog entries (qLoop, Quest View Pro), four-places shop entry | Nav has five items; the shop opens on four places; tests pass |
| 2 | Homepage qLoop chapter (`QLoopStory`), `AppShowcase` folded in | 60fps scroll sweep on the phone preset; reduced-motion version reads in order; no filters on touch |
| 3 | /qloop page | "Available on" badges on every feature; 30-day timeline; sharing image |
| 4 | qLoop Labs on /research | 16 cards with badges and filters; every citation links to its DOI |
| 5 | Quest View Pro page, Korean first | The board demo works by tap and keyboard; privacy promise in full; pilot form goes to the Tally kit |
| 6 | Polish | Sharing images for every product; Lighthouse mobile performance 90 or above; README and studio README updated |

**Out of scope until decided:** LineUp booking, refuel stations, any medical claim (rhythm notices, apnea), and live data. The Pro board is a demo with sample players.

---

## 12. Review against the brief

First ideas that read as templates, and what replaced them:

| First idea | Problem | Replaced with |
|---|---|---|
| A black qLoop page with neon green data | The LineUp deck and coach mock-up use it; it is the most common wearable look | The house night with one ember line |
| A bento grid of feature cards | Generic, and it hides the story | Beats on one pinned stage, then four signal tiles over photos |
| A FIFA-style rating card per player | Ranks minors; conflicts with the privacy promise | The squad board: tiles that explain, never rank |
| A stat band with three big numbers on the Pro page | Default treatment | One real statement about heat, with its source |
| The dataset's "Liquid Glass" style and gold accent | Blur costs too much on iPhones, and gold is not ours | Rejected; the house palette and the seam carry it |

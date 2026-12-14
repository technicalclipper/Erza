# Erza

An Android app idea: an on-device AI that reads each notification, understands its context, scores how much it matters to you, and then mutes it, delivers it silently or alerts you. Your priorities, context and rules shape the score, and nothing leaves the phone.

**Status (14 Dec 2026):** idea stage, entering the [iQOO Builders Cup – India Edition](docs/hackathon.md). The app itself hasn't been built yet. This repo holds the concept demo video, the pitch deck and the planning docs.

## What's here

| Path | What it is |
|---|---|
| [`deck/`](deck/) | The pitch deck, a Next.js website: 11 slides covering the problem, who suffers, how it hurts, whether it's worth solving and should be solved, how Erza solves it, uses, and on-device AI and privacy. The [README](deck/README.md) explains how to run, edit and export it. |
| [`erza-video/`](erza-video/) | The 63-second concept demo video, built in code with Remotion. Watch [`erza-video/out/erza-demo.mp4`](erza-video/out/erza-demo.mp4). The [README](erza-video/README.md) explains how to edit and re-render it. |
| [`docs/product-doc.txt`](docs/product-doc.txt) | The full product doc: problem, solution, architecture, features |
| [`docs/review.md`](docs/review.md) | Review of the product doc: what's strong and what to fix |
| [`docs/prototype-plan.md`](docs/prototype-plan.md) | What to build in the 5-day prototype round if shortlisted |
| [`docs/hackathon.md`](docs/hackathon.md) | Hackathon facts: tracks, prize, eligibility, registration |
| [`docs/top15-assessment.md`](docs/top15-assessment.md) | Honest odds of making the top 15, compared with Google and Apple's versions and past winners, and what to change |
| [`docs/name-ideas.md`](docs/name-ideas.md) | Alternative product names, in case "Erza" changes |

## Key dates

| Date | What |
|---|---|
| **Dec 15** | **Registration and idea submission close (11:59 PM IST, per Internshala)** |
| Dec 16 | Round 1 shortlist (about 100 teams) |
| Dec 16–20 | Prototype round on any Android phone, with USD 50 of AI credits and a mentor |
| Dec 22 | Top 15 announced |
| Dec 26–27 | In-person finale in Bengaluru: a 30-hour build on the iQOO 16 |

## Next steps

1. Submit the idea by Dec 15: a one-page version of the product doc, framed as a plan (see the end of [`docs/review.md`](docs/review.md)).
2. Start logging real notifications now, so there's data for the classifier and an accuracy test by Dec 16 ([`docs/prototype-plan.md`](docs/prototype-plan.md)).
3. If shortlisted, build the prototype Dec 16–20 and put the Android app in this repo next to `erza-video/`.

## Working on the deck

```powershell
cd deck
npm ci
npm run dev
```

Open http://localhost:3000 and use the arrow keys. Each slide is a file in `deck/slides/`.

## Working on the video

```powershell
cd erza-video
npm ci
npm run studio
```

Every piece of text, color, timing and score is in `erza-video/src/config.ts`. Render with `npm run render`.

# Erza pitch deck

An 11-slide pitch deck built as a Next.js website. It uses the same colours, fictional apps and logo as the demo video.

| # | Slide | Point it makes |
|---|---|---|
| 1 | Intro | Never miss what matters. |
| 2 | The problem | Your phone can't tell a fraud alert from a sale. |
| 3 | Who suffers | Students, professionals, families, bank and UPI users, and what each one loses. |
| 4 | How it hurts | Buried, broken focus, all or nothing, fake urgency. |
| 5 | Is it worth solving? | Four sourced numbers. |
| 6 | Should it be solved? | Yes, with guardrails. |
| 7 | How we solve it | Catch, understand, score, act. Three outcomes. |
| 8 | You stay in control | Priorities, context, rules. |
| 9 | Uses | The same app gets different decisions. |
| 10 | On-device AI and privacy | Runs on the phone and stays on the phone. |
| 11 | Close | Recap. |

## Run it

```powershell
npm ci
npm run dev
```

Open http://localhost:3000.

| Action | Keys |
|---|---|
| Next slide | `→` `↓` `Space` `PageDown`, a scroll or a swipe |
| Previous slide | `←` `↑` `Shift+Space` `PageUp` |
| First or last slide | `Home` / `End` |
| Full screen | `F` |

Every slide has its own link, for example `/#privacy`. On a phone or a portrait screen, the deck becomes one page you scroll.

## Edit it

| To change | Edit |
|---|---|
| Product name, tagline, event line | `lib/brand.ts` (every slide uses it) |
| One slide's text or layout | `slides/<Slide>.tsx` |
| Slide order, or adding and removing slides | `app/page.tsx` |
| Colours, sizes, animation | `app/globals.css` |
| Fictional apps | `lib/apps.ts` |

All sizes use `--u`, which is 1% of the slide width. Each slide keeps its layout at any window size, so if it fits at one size it fits at all of them.

## Export as PDF

Open the deck in Chrome, press `Ctrl+P` and choose **Save as PDF**. Turn on **Background graphics**. Each slide prints as its own 16:9 page.

## Put it online

`npm run build` makes a static site. The quickest host is Vercel: import the GitHub repo and set the root directory to `deck`.

## Sources for slide 5

- **237 notifications a day:** median for 11–17-year-olds over a week of tracking on Android phones. [Common Sense Media, *Constant Companion*, 2023](https://www.commonsensemedia.org/press-releases/teens-are-bombarded-with-hundreds-of-notifications-a-day). Over a 16-hour waking day, that is about one every four minutes.
- **95% of WhatsApp users surveyed:** get one or more unsolicited commercial messages every day. [LocalCircles survey, Feb 2023](https://business-standard.com/article/current-affairs/95-whatsapp-users-in-india-receive-pesky-communication-every-day-survey-123022201184_1.html).
- **24 billion UPI payments:** 24.07 billion in September 2026, per NPCI monthly data, about 800 million a day ([report](https://startuptalky.com/upi-transactions-september-2026/)).
- **0 taps:** getting a call or text alert, without answering it, hurt performance on an attention task by about as much as actually using the phone. [Stothart, Mitchum and Yehnert, *J. Exp. Psychology: Human Perception and Performance*, 2015](https://www.sciencedaily.com/releases/2015/07/150709133044.htm).

Check these again before presenting. The UPI figure updates every month.

## Rules followed

- **App names:** all are fictional (Chatly, Cartly, Northstar Bank and others). No real brands appear.
- **Scores:** only the score is shown, never how it is calculated. The example scores are illustrative, not measured.
- **Claims:** no accuracy, time-saved or user-study results are claimed, because the app is not built yet.

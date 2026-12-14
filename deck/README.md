# Erza pitch deck

A 10-slide pitch deck built as a Next.js website, on the same template as the Show Auditions deck: a fixed 1920×1080 stage scaled to the window, Instrument Serif / Instrument Sans / DM Mono, and the `bg.jpg` glow background.

| # | Slide | Point it makes |
|---|---|---|
| 1 | Cover | Never miss what matters. |
| 2 | The problem | One buzz for everything. |
| 3 | Who it costs | Students, professionals, families, bank and UPI users. |
| 4 | How often | Four sourced numbers. |
| 5 | How it works | Catch, understand, score, act. Three outcomes. |
| 6 | Under the hood | Embedding, similar past alerts, gradient boosting, heads-up over Do Not Disturb. |
| 7 | You stay in control | Priority people, context, rules. |
| 8 | Same app, different call | It reads the message, not the logo. |
| 9 | On-device AI | Runs on the phone and stays on the phone. |
| 10 | Close | Recap. |

## Run it

```powershell
npm ci
npm run dev
```

Open http://localhost:3000.

| Action | Keys |
|---|---|
| Next slide | `→` `↓` `Space` `PageDown`, click the right of the screen, or swipe |
| Previous slide | `←` `↑` `PageUp`, click the left third, or swipe |
| First or last slide | `Home` / `End` |
| Full screen | `F` |

Every slide has its own link, for example `/#8`. Below 900px wide the deck becomes one page you scroll.

## Edit it

| To change | Edit |
|---|---|
| Product name, tagline, event line | `lib/brand.ts` (every slide uses it) |
| Slide text, layout, order | `app/slides.tsx` |
| Colours, type, motion | `app/globals.css` (animations restart each time a slide is shown; off under reduced motion) |
| Animated SVGs | `app/motion.tsx` |
| Fictional apps | `lib/apps.ts` |

Slides are laid out in pixels on a 1920×1080 stage and scaled to fit. Below 900px wide they stack into one scrolling page on a 720px canvas.

## Export as PDF

Open the deck in Chrome, press `Ctrl+P` and choose **Save as PDF**. Turn on **Background graphics**. Only the current slide prints; for a full PDF, print each slide or screenshot them.

## Put it online

`npm run build` makes a static site. The quickest host is Vercel: import the GitHub repo and set the root directory to `deck`.

## Sources for slide 4

- **237 notifications a day:** median for 11–17-year-olds over a week of tracking on Android phones. [Common Sense Media, *Constant Companion*, 2023](https://www.commonsensemedia.org/press-releases/teens-are-bombarded-with-hundreds-of-notifications-a-day). Over a 16-hour waking day, that is about one every four minutes.
- **95% of WhatsApp users surveyed:** get one or more unsolicited commercial messages every day. [LocalCircles survey, Feb 2023](https://business-standard.com/article/current-affairs/95-whatsapp-users-in-india-receive-pesky-communication-every-day-survey-123022201184_1.html).
- **24 billion UPI payments:** 24.07 billion in September 2026, per NPCI monthly data, about 800 million a day ([report](https://startuptalky.com/upi-transactions-september-2026/)).
- **0 taps:** getting a call or text alert, without answering it, hurt performance on an attention task by about as much as actually using the phone. [Stothart, Mitchum and Yehnert, *J. Exp. Psychology: Human Perception and Performance*, 2015](https://www.sciencedaily.com/releases/2015/07/150709133044.htm).

Check these again before presenting. The UPI figure updates every month.

## Rules followed

- **App names:** all are fictional (Chatly, Cartly, Northstar Bank and others). No real brands appear.
- **Scores:** only the score is shown, never how it is calculated. The example scores are illustrative, not measured.
- **Claims:** no accuracy, time-saved or user-study results are claimed, because the app is not built yet.

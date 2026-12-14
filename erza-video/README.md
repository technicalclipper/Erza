# Erza: concept demo video

A 63-second motion graphic (1920×1080, 60 fps, H.264, yuv420p) built in code with [Remotion](https://www.remotion.dev/) (React + TypeScript). The phone, the app icons, the logo and every sound effect are drawn or synthesized in code. No outside assets are used, so nothing needs a licence.

The current render is [out/erza-demo.mp4](out/erza-demo.mp4). The brief it was built from is [BRIEF.md](BRIEF.md).

## Look and sound

- **Theme:** the same as the pitch deck (`../deck`). Warm near-black `#0D0908`, coral `#FF6A55` and salmon `#FF9A85`, Instrument Serif headlines (accent lines in italic), Instrument Sans for UI and DM Mono for labels. The deck's grainy coral glow photo (`public/bg.jpg`) is the backdrop. It sits on the phone's side, under centred moments, and fills the frame for the logo.
- **Transitions:** each scene cut (`T.cuts` in `src/config.ts`) gets a coral light sweep across the frame (`Sweep` in `src/components/Effects.tsx`). The phone itself still moves continuously between scenes.
- **Sound:** every cut has its own sweep sound: a riser, a whoosh panned with the light, and a soft low hit. A quiet warm pad runs under the whole film. All of it is synthesized in `scripts/make-sfx.ts`.

## Setup

You need Node.js 18 or newer (it was built with Node 26) and npm. It works on Windows, macOS and Linux.

```powershell
npm ci
```

The first preview or render downloads Remotion's headless Chrome automatically, about 100 MB.

## Commands

Open the studio to preview and scrub the video in the browser (it builds the sound effects first):

```powershell
npm run studio
```

Render stills at chosen seconds into `out/stills/`, to check layout before a full render:

```powershell
npm run stills -- 6.5 40.2 61
```

Render the final video. This rebuilds the sound effects, renders `out/erza-demo-raw.mp4`, then converts it to standard-range color as `out/erza-demo.mp4`. It takes about 5 to 10 minutes on a fast machine.

```powershell
npm run render
```

Type-check after editing:

```powershell
npx tsc --noEmit
```

## Where to change things

| Path | What it is |
|---|---|
| `src/config.ts` | **Start here.** All text, colors, timings (`T`, in seconds, including the transition `cuts`) and the pipeline cards (scores, chips, decisions) |
| `src/scenes/` | One file per scene group: Flood, Rewind, Setup, Pipeline, Replay, OnDevice |
| `src/components/` | Phone, notification card, score dial, logo (`ErzaMark.tsx`), headlines, effects |
| `src/rig.ts` | Where the phone is and how big it is over the whole film, plus the camera push-ins |
| `src/timeline.ts` | Notification arrival schedule and the sound-effect event list |
| `src/Video.tsx` | Puts all the layers together |
| `scripts/make-sfx.ts` | Synthesizes `public/sfx/sfx.wav` from the event list |
| `scripts/stills.mjs` | Renders preview stills |
| `scripts/finalize.mjs` | Converts the raw render to standard-range yuv420p (run by `npm run render`) |
| `CUE_SHEET.md` | Music brief: mood per scene and key-hit timestamps |
| `BRIEF.md` | The original prompt for the video |

Sound effects are timed from `T` in `src/config.ts`, so they move with the picture automatically. `npm run studio` and `npm run render` both rebuild them. The generated `public/sfx/sfx.wav` is not committed.

## Scenes

| # | Time (s) | Scene |
|---|---|---|
| 1 | 0 – 8 | Flood: notifications pile up, "Every app thinks it's important." |
| 2 | 8 – 18.2 | The miss: Ananya's message gets buried, then the break-up. "Notifications get dumped on you. / Then you get dumped." |
| 3 | 18.2 – 23 | Rewind, then "Meet Erza." |
| 4 | 23 – 32.4 | Setup: priorities, context, rules |
| 5 | 32.4 – 45.7 | How Erza decides: Read → Understand context → Your priorities & rules → Score (Ananya 9.6, Cartly 1.8, Bank 6.1) |
| 6 | 45.7 – 53.2 | Same day, different ending: the priority alert, the reply, the heart |
| 7 | 53.2 – 57.9 | 100% on-device |
| 8 | 57.9 – 63 | End card: "Never miss what matters." and "Concept demo · iQOO Builders Cup 2026" |

## Where the video differs from this brief

- It runs 63 s, not 60 s, and scenes start slightly off the brief's timestamps. `CUE_SHEET.md` has the real times.
- There is no music, only synthesized sound effects. The cue sheet is there to brief a composer or cut a licensed track.
- Remotion renders full-range color (`yuvj420p`), so `scripts/finalize.mjs` converts it to `yuv420p` at CRF 17.

## Rules the video keeps

- Only one final score appears per notification. No formula, weights, sub-scores or threshold numbers are shown, and the dial bands are drawn as even thirds.
- All apps, the bank and the people are fictional. The phone is generic and drawn in code.
- The end card says "Concept demo".

## Notes

- **Renaming the product:** the name is in `src/config.ts`. The logo is an "E" made of three rows of dots and pills joined by liquid necks, so a new name also needs a new mark. It lives in `src/components/ErzaMark.tsx` here and in `deck/components/ErzaMark.tsx` and `deck/app/icon.svg` in the deck.
- **Committing renders:** `out/erza-demo.mp4` is tracked so everyone can watch the current cut. Each new render adds about 30 MB to the repo's history, so commit only renders worth keeping.
- **Windows long paths:** if the project sits in a very deep folder (path over 260 characters), Windows can't launch Remotion's Chrome and rendering fails with `ENOENT`. Move the project to a shorter path. Or copy `node_modules/.remotion/chrome-headless-shell/<version>/win64/chrome-headless-shell-win64` to somewhere short like `C:\chs`, then pass `--browser-executable=C:\chs\chrome-headless-shell.exe` to `remotion render`, or set `$env:REMOTION_BROWSER` to that path for `npm run stills`.

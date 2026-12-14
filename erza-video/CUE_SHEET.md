# Erza concept demo: music cue sheet

The rendered MP4 has **sound effects only**. Every effect is synthesized in code, so you can use them without any licence. There is no music. Use this sheet to brief a composer or to cut a licensed track to the picture.

- **Length:** 63.0 s (3780 frames at 60 fps)
- **Tempo:** about 100 BPM. One beat is 0.6 s and one 4/4 bar is 2.4 s.
- **Key feel:** a minor, sparse first half. It turns major and warm at the logo, 19.9 s.
- **Mix:** keep the music about 6 dB under the SFX bed. Duck a further 3 to 4 dB under the four main hits (13.7, 40.1, 48.85 and 58.65 s). Aim for about −16 LUFS integrated for web playback.
- **Sync:** the edit is not locked to a beat grid. To land the cue's big downbeat on the logo, start the track so a bar begins at **19.9 s**. Every timing lives in `src/config.ts` (`T`), so you can also nudge the picture to the music and re-render.

## Mood by scene

| Scene | Time (s) | Mood and arrangement |
|---|---|---|
| 1. Flood | 0.0 – 8.0 | Tense and cluttered. Ticking hats and a nervous arpeggio. Density rises with the notifications. No melody. |
| 2. The miss | 8.0 – 18.2 | Peak clutter at 12.25. **Everything stops at 13.0.** Near-silence (room tone, one sub note) through the break-up at 13.7. One sparse, sad piano note under the headlines. |
| 3. Rewind + "Meet Erza." | 18.2 – 23.0 | A reverse swell from 18.2 to 19.5, then **the turn at 19.9**: a warm pad chord, and the key goes major. |
| 4. Setup | 23.0 – 32.4 | Light and confident. A soft pulse enters, with small plucks on the taps (25.5, 28.1, 30.7, 31.2, 31.7). |
| 5. How Erza decides | 32.4 – 45.7 | A steady groove at 100 BPM. Accent the three decisions: 40.1 (big), 43.25 (soft, muted) and 44.88 (medium). |
| 6. Same day, different ending | 45.7 – 53.2 | The same groove, brighter. A lift into the heart reply at 51.45. |
| 7. 100% on-device | 53.2 – 57.9 | Breakdown, airy and spacious. A gentle build into the end. |
| 8. End card | 57.9 – 63.0 | **Final resolve at 58.65.** Let it ring, then fade out from 62.4 to black at 63.0. |

## Key hits

| Time (s) | Frame | Approx. bar.beat @100 | Picture | SFX already in the mix |
|---|---|---|---|---|
| 0.15 | 9 | 1.1 | Phone buzz, cold open | buzz |
| 1.50 | 90 | 1.3 | First notification | pop |
| 4.90 | 294 | 3.1 | "Every app thinks it's important." | – |
| 9.00 | 540 | 4.4 | Ananya: "can we talk tonight?" (gets buried) | message pop |
| 12.25 | 735 | 6.1 | Peak waterfall | pop roll |
| 13.00 | 780 | 6.2 | Stack clears, silence | whoosh out |
| **13.70** | 822 | 6.3 | **Break-up message: hard hit** | low pop (sub hit at 16.4) |
| 15.30 | 918 | 7.2 | "Notifications get dumped on you." | – |
| 16.40 | 984 | 7.4 | "Then you get dumped." | – |
| 18.20 | 1092 | 8.3 | Rewind starts | tape-rewind sweep |
| **19.90** | 1194 | 9.2 | **Erza logo forms: the turn** | swell (from 19.45) + sparkle |
| 21.00 | 1260 | 9.4 | "Meet Erza." | – |
| 23.80 | 1428 | 10.4 | "Set your priorities." | – |
| 33.20 | 1992 | 14.4 | Pipeline appears | shimmer |
| **40.10** | 2406 | 17.3 | **Ananya scores 9.6: Priority alert** | two-note chime |
| 43.25 | 2595 | 19.1 | Cartly scores 1.8: Muted | soft thunk |
| 44.88 | 2693 | 19.3 | Bank scores 6.1: Delivered silently | soft tick |
| 46.30 | 2778 | 20.2 | "Same day." | – |
| **48.85** | 2931 | 21.2 | **Priority alert on the phone** | two-note chime |
| 51.45 | 3087 | 22.2 | Heart reply arrives | receive tone |
| 51.55 | 3093 | 22.2 | "Different ending." | – |
| 54.20 | 3252 | 23.3 | On-device boundary traces | shimmer |
| 54.60 | 3276 | 23.4 | "100% on-device." | – |
| 55.50 | 3330 | 24.1 | Cloud struck through | soft thunk |
| 58.00 | 3480 | 25.1 | Phone morphs into the logo | whoosh |
| **58.65** | 3519 | 25.2 | **Logo fills: final resolve** | swell (from 58.2) + sparkle |
| 59.10 | 3546 | 25.3 | "Erza" wordmark | – |
| 62.40 | 3744 | 27.1 | Fade to black begins | – |
| 63.00 | 3780 | 27.2 | End | – |

The bar.beat column assumes the music starts at 0.0 s. It is a guide, not a grid lock.

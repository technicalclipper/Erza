# Video brief

This is the prompt the demo video was built from. The finished video follows it, with the differences listed in [README.md](README.md#where-the-video-differs-from-this-brief).

---

Create a production-grade motion graphic demo video for "Erza", an Android app concept.

## Output
- 1920×1080, 60 fps, H.264 MP4 (CRF 18, yuv420p), about 60 seconds.
- Build it in code with Remotion (React + TypeScript) and render with the Remotion CLI.
- Keep every on-screen text, color and timing in one config file so I can edit them later.
- Before rendering the full video, render one still per scene and check for overlapping or clipped text and misalignment. Fix issues, then render.
- Deliver: the final MP4, the source project, and a music cue sheet.

## What Erza is
An AI notification organizer that runs entirely on the phone. It reads each notification, understands its context, applies the user's priorities and rules, gives it one score out of 10, and then mutes it, delivers it silently, or raises a priority alert.

## Hard rules
- Show only ONE final score per notification (e.g. "9.6"). Never show a formula, weights, sub-scores, or threshold numbers.
- No real brands or logos (no WhatsApp, Instagram, Amazon, Swiggy, Google, iQOO logos). Use the fictional apps below with simple original icons.
- Generic modern Android phone drawn in code: thin bezels, centered punch-hole camera, rounded corners. Not a real device model.
- Mark it as a concept: small "Concept demo" text on the end card.

## Fictional cast
- Ananya: the girlfriend, messaging through "Chatly"
- Apps: Cartly (shopping), Munch (food delivery), Loop (social), Northstar Bank, Teamly (work chat)

## Visual style
- Premium dark product-film look, like Apple or Linear launch videos.
- Background #0B0B10 with a soft radial gradient, subtle film grain (2–3% opacity) and a light vignette.
- Erza accent color: indigo #7C6CFF.
- Decision colors: Priority = coral #FF5A5F, Silent = cyan #2EC4D6, Muted = slate #5B6170.
- Font: Inter. Headlines weight 700 with -2% letter spacing; UI weight 500.
- Headlines max ~7 words. Every line stays on screen at least 1.5 seconds.
- Notification cards: frosted glass, 20 px corner radius, soft shadow, app icon, app name, title, message, timestamp.
- Emoji rendered consistently (Noto Color Emoji or SVG).
- 8 px spacing grid, 5% safe margins on all sides.

## Motion
- Never use linear easing. Entrances use expo-out, cubic-bezier(0.16, 1, 0.3, 1).
- Notification cards move on springs: slight overshoot, settling in under 400 ms.
- Stagger grouped elements by 40–60 ms.
- Motion blur on fast movement.
- Slow camera push-ins (2–4% scale per scene) for depth.
- Connect scenes with match cuts and object continuity instead of hard cuts.

## Storyboard

### Scene 1: The flood (0:00–0:08)
Black screen. A single phone buzz. The phone fades in at center. Notifications start stacking, slowly at first, then faster until the screen is a waterfall. A counter in the top-right ticks up: "Today: 312 notifications".
Headline: "Every app thinks it's important."

### Scene 2: The miss (0:08–0:18)
Inside the flood, "Chatly · Ananya: can we talk tonight?" appears, glows softly for a moment, then gets buried under:
- "Cartly: FLAT 70% OFF, today only"
- "Loop: 12 people liked your post"
- "Munch: Hungry? 🍕"

Later, "Ananya: you've been ignoring me all day." appears and gets buried again.

The flood stops and the screen clears. One notification slides in alone:
"Ananya: I think we should break up."
Hold for 1.5 seconds in silence.
Headline 1: "Notifications get dumped on you."
Headline 2: "Then you get dumped."

### Scene 3: Rewind (0:18–0:23)
A clean, modern rewind: notifications fly back up in reverse with motion blur, and a clock spins backwards. The Erza logo forms out of indigo light.
Headline: "Meet Erza."
Subline: "Notifications that understand what matters."

### Scene 4: You set what matters (0:23–0:33)
The phone shows Erza's setup screen in three quick beats, with a touch-ripple showing each tap:
1. Priorities: a people list ("Ananya", "Mom", "Manager"). Tap the star next to Ananya, which marks her "Top priority".
2. Context: modes "Working", "Studying", "Sleeping". Toggle "Working" on.
3. Rules: "Mute Cartly promos", "Keyword 'limited offer' → Mute", "Quiet hours 11 PM – 7 AM".

Headline: "Set your priorities. Erza handles the rest."

### Scene 5: How it decides (0:33–0:45)
The card "Ananya: can we talk tonight?" lifts out of the phone into a horizontal pipeline of four glowing nodes joined by a light trail:
Read → Understand context → Your priorities & rules → Score

- Understand context: chips pop in reading "Personal" and "Needs reply".
- Your priorities & rules: a chip reading "Ananya = Top priority" lights up.
- Score: a circular dial with three colored bands (muted, silent, priority; no numbers on the bands) counts up from 0.0 to 9.6 and lands in the coral band. Label: "Priority alert".

Then two more cards run through the same pipeline quickly, about 1.5 seconds each:
- "Cartly: FLAT 70% OFF" → "Promotion" → 1.8 → "Muted" (the card dissolves into grey dust)
- "Northstar Bank: ₹2,400 debited" → "Finance" → 6.1 → "Delivered silently"

### Scene 6: Same day, different ending (0:45–0:52)
Back on the phone, the same day replays. Promotions dissolve silently before they land, and the screen stays calm. Ananya's message breaks through as a coral priority alert with a distinct chime, even with Focus mode on. A thumb taps reply: "Free at 8? ❤️". Her reply arrives: "❤️".
Headline: "Same day. Different ending."

### Scene 7: On-device (0:52–0:57)
The camera pulls back and the pipeline shrinks back inside the phone. A soft indigo boundary traces the phone's outline. Data particles flow inside and bounce off the edge. Outside the phone, a cloud icon is struck through.
Headline: "100% on-device."
Subline: "Your notifications never leave your phone."

### Scene 8: End card (0:57–1:02)
Erza logo and wordmark, centered.
Tagline: "Never miss what matters."
Small text at the bottom: "Concept demo · iQOO Builders Cup 2026"

## Sound
- Synthesize all sound effects in code; no downloaded audio. Include:
  - soft notification pops, with slight pitch variation so the flood doesn't sound robotic
  - a low phone buzz in scene 1
  - a whoosh for the rewind
  - a warm two-note chime for the priority alert
  - a subtle muffled thunk for each mute
  - a low swell under the logo reveal
- No music track. Provide a cue sheet with:
  - suggested tempo (~100 BPM)
  - mood per scene: tense and cluttered → silence → calm and confident
  - timestamps for the key hits: the break-up message, the logo reveal, the priority alert, and the end card

## Quality bar
- Nothing overlaps or gets clipped, and text is crisp at 1080p.
- Spacing is consistent, and every movement is eased.
- No element appears without an animation.
- A frame grabbed from any second should look like a polished poster.

# Prototype plan

*Written 14 Dec 2026, when nothing had been built yet. Only the idea is needed by Dec 15; a working prototype is needed only if the team is shortlisted, for the Dec 16–20 round on any Android phone.*

## 1. Rewrite the doc as a plan
Right now it reads as if the app already exists. It marks features as "Present" and says it was "grounded in the current application source." It also gives exact details like the scoring thresholds and the 90-day cleanup. If you submit it as is, you're claiming features you don't have, and that falls apart the moment a mentor asks for a demo. Change every "Present" to "Planned" and drop the "Current boundary" notes. Stating plainly that it's an idea with a clear build plan is a strength in an idea round.

## 2. Plan a prototype you can build in 5 days
The doc describes months of work. If you're shortlisted, here's what fits in Dec 16–20:

**Build:**
- **Notification access, cancel and repost:** Use Android's notification listener (the system permission that lets an app read and cancel other apps' notifications), and carry the original notification's tap action and reply button over to the repost.
- **A classifier you don't have to train:** Use a small pretrained embedding model run on the phone with ONNX Runtime. Compare each notification with 20–50 hand-written examples per category, like promo, payment, OTP, personal or work, and pick the closest match. That makes the "semantic embeddings" claim true from day one. Use a multilingual model such as `paraphrase-multilingual-MiniLM-L12-v2`, since many Indian notifications mix Hindi and English.
- **Hard safety rules:** Detect OTPs with a simple pattern, and never touch calls or alarms.
- **An Inbox that shows a reason for every decision.**
- **One or two rules**, such as app and sender rules.

**Leave for later:** database encryption, learning from user behavior, the Qwen3 language model, schedule rules, and the tablet layouts.

**Save for the finale (Dec 26–27 on the iQOO 16):** an on-device summary of what was muted, plus "alert me next time / don't alert me" feedback buttons. Both demo well and give you something new to build in those 30 hours.

**Start before the shortlist:** You can begin now. Build a simple app that logs your own notifications, so by Dec 16 you have real data for the category examples and a small accuracy test.


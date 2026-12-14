# Review of the product doc

*Written 14 Dec 2026, before the idea submission. Feedback on [product-doc.txt](product-doc.txt).*

This is a strong idea, and it fits the Builders Cup's Productivity track well. A notification filter can only run on the phone, so it easily meets the "phone must be central" rule, and you already have working code. The doc is unusually honest about what's built versus what's planned, which is good. As written, though, it undersells what works, oversells what doesn't, and has a few product gaps that judges or real users will notice quickly.

## What's strong
- **The core idea is easy to grasp.** Notifications from the same app can matter very differently, and "important" isn't the same as "urgent." The WhatsApp examples make this concrete.
- **The privacy story is believable.** The models run on the phone, and the database is encrypted with its key protected by the phone's secure key store.
- **The capability-status table in section 7.** Keep it.

## What I'd fix

1. **The headline describes something that isn't built yet.** The doc calls embeddings plus context classification "the primary intelligence." What actually runs is an importance score and an urgency score, combined as `0.6×importance + 0.4×urgency`. If a judge asks you to show the embedding pipeline, you can't yet. Lead with what runs and present embeddings as the next step.

2. **Rules and AI contradict each other.** The doc's principle is "AI first, rules second," but the code checks your rules first and only asks the model when no rule matches. So a 10 PM–7 AM quiet-hours rule mutes everything, and the model never sees a 2 AM fraud alert. A better design: quiet hours raise the bar for alerting (for example, only scores of 9 or more get through) instead of muting everything.

3. **A wrong mute can't be undone.** Erza doesn't save the content of muted notifications, so if the model mutes an OTP or a family message, it's gone. Nothing would make people stop trusting a filter faster. Keep muted content encrypted for 24–48 hours, or show a "muted today" summary. Also never touch calls, alarms, OTPs, or ongoing notifications like music and navigation.

4. **Reposted notifications lose their buttons.** Without inline reply on WhatsApp messages, people won't keep Erza on. You can usually copy the original notification's tap action and buttons, including reply, onto the reposted one. I'd try this first.

5. **The Inbox only records mutes.** People trust a filter when they can see why it did something. Show every decision with its reason, like "Muted: promotional, score 2.4" or "Priority: matched rule Alex*". It's cheap to build and looks great in a demo.

6. **There are no accuracy numbers.** The doc is right not to make claims it can't back up, but judges will ask how the models were trained and how accurate they are. Even 300 real notifications you label by hand, with a breakdown of what the model got right and wrong, is far better than nothing.

7. **Smaller fixes:**
   - The categories don't match. The model has eight contexts, but the Inbox filters are All, Urgent, Updates, Social and Promos. "Urgent" is a priority level, not a category, which blurs the very distinction the doc argues for.
   - Rule actions look arbitrary: keyword rules can't trigger a priority alert, sender rules can't "let through," and schedule rules can only mute. Let every rule type use all three actions.
   - App rules match on the app's display name, which can change or vary by language. Match on the package name instead.
   - The app requests internet access and allows Android backup, which weakens the privacy pitch. Backup also breaks in practice: a restored database can't be opened, because the key that unlocks it isn't backed up. If you drop internet access, you can say "Erza can't send your notifications anywhere," and anyone can check that.

## How it compares
Expect judges to ask whether phones already do this. Apple has Prioritize Notifications, and Google has been adding on-device notification summaries and automatic grouping of promotions and news on Pixels. Your answer: Erza works on any Android 9+ phone, including iQOOs, and the user stays in control, with rules and a visible reason for every decision.

The Qwen3 language model is mostly extra download size as a backup classifier. As a feature, it could be your best finale demo: an on-device summary of what Erza muted, like "3 payments, 2 deliveries, Alex asked about dinner." That's a good thing to build in the 30 hours on the iQOO 16.

## For the deadline tomorrow (Dec 15)
The doc is about 5,000 words and explains the pipeline four times. The idea submission should be about one page:
- the problem, in 3 lines
- the solution
- what's built today
- what you'll build at the finale
- the track (Productivity)

Put all the "not yet validated" caveats into the one status table.

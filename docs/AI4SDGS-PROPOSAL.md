# AI4SDGs Proposal: AI Copilot for the Desk with Voice-First Help Requests

Working proposal for the **UNDP × Tencent Youth AI4SDGs Challenge** (deadline 31 December 2026).

The challenge asks for a working AI prototype or MVP tested with users, built by a youth-led
startup or nonprofit in Asia-Pacific, ideally serving public services, climate or disability
inclusion. VerifiedNepal already serves the first two; this feature adds the third and makes AI
central to how help reaches people.

---

## The problem

`docs/FEATURES.md` says it plainly: *"There is no computer matchmaking — a real person looks at
the needs and offers and manually connects the right ones."*

That human check is why the platform can be trusted. It is also the bottleneck. During a flood
surge, every need waits in the pending pile until a volunteer moderator reads it, verifies it,
and hand-searches for a matching offer, drop center or organization. Help is slowest exactly
when it matters most.

A second gap: the help form assumes the person can read and type. Elderly people, low-literacy
users, blind users, and someone holding a cracked phone in the rain are the people most likely
to be left out.

## The feature

An AI copilot that does the reading and searching so humans spend their time deciding.
**AI never publishes, rejects or matches anything on its own.**

1. **Voice-first intake.** Someone speaks their need in Nepali or English (or mixed
   Nepali-English text). AI turns it into the structured need form: category, number of
   people, municipality and ward (validated against the existing admin-unit list), and
   medical or vulnerability flags. The result is read back for confirmation before
   submission.
2. **Urgency triage on the Desk.** The pending queue is ranked by need, not arrival time.
   "Infant, no clean water, 3 days" goes above "tarpaulin for shed", with a one-line reason
   shown for every ranking.
3. **Duplicate and fraud flags.** The same family reported by two different people, copied
   wording, and contact details reused across districts are flagged for the moderator.
4. **Suggested matches.** For each published need, AI proposes the top three offers, drop
   centers or organizations by category, district, capacity and distance, each with a reason.
   The moderator confirms with one click.
5. **Audit trail.** Every AI-assisted action is recorded in the public audit log as
   *"AI-suggested, approved by moderator X"*, so the platform's transparency carries over to
   the AI.

## SDG mapping

| SDG target | How the feature contributes |
|---|---|
| **11.5** Reduce deaths, people affected and economic losses from disasters (primary) | Shorter time from request to delivered help |
| **1.5** Build resilience of poor and vulnerable people | Triage puts the most vulnerable households first |
| **13.1** Strengthen resilience to climate-related hazards | Built for floods, landslides and glacial-lake outbursts in Nepal |
| **10.2** Social inclusion of all, irrespective of disability | Voice intake for people who cannot use a text form |
| **16.6** Effective, accountable, transparent institutions | Every AI suggestion and human decision is in the public audit log |

## Why this feature

- **It builds on what exists.** Needs, offers, the Desk, the audit log, drop centers and the
  AI chat widget are already live. This is an addition, not a new product.
- **It can be tested with users before the deadline.** Moderators are an existing user group,
  and the prototype can be piloted with them.
- **Impact is measurable:**
  - time from submission to publication
  - time from publication to a match
  - needs handled per moderator-hour
  - duplicates and fakes caught before publication
  - share of needs submitted by voice
- **It answers the obvious AI objection.** A human stays in charge of every decision, which
  is the platform's existing trust model.

## Scope

**Prototype (by 31 December 2026):**
- Voice intake in Nepali and English
- Urgency ranking on the Desk pending queue
- Suggested matches for published needs
- Audit-log entries for AI-suggested actions
- A 1–2 week pilot with moderators, with before/after timings logged from day one

**Grant phase:**
- More languages for affected regions (e.g. Tamang, Maithili)
- Duplicate and fraud detection, including delivery-receipt consistency checks
- Offline / low-bandwidth intake (SMS or IVR) for areas with damaged networks

## Safeguards

- **Human in the loop.** AI output is a suggestion; only moderators publish, reject or match.
- **Privacy.** Phone numbers, names and exact locations are removed or masked before any text
  is sent to an AI model. Voice recordings are not stored after transcription unless the
  person consents.
- **Explainability.** Every ranking and match suggestion carries a short, human-readable
  reason.
- **No face recognition.** Photos are not used for identity matching.
- **Fallback.** If the AI service is unavailable, the existing manual form and Desk keep
  working unchanged.

## Alternatives considered

- **Missing-person reunification matcher.** Fuzzy name matching between site posters and the
  official rescued and missing lists, across English and Devanagari spellings. Strong
  emotionally, but needs careful consent handling; a candidate for later.
- **Forecast-driven pre-positioning of drop centers.** Combine rainfall and glacial-lake
  forecasts with past need patterns to stock kits before a disaster. The strongest climate
  story, but impact can't be shown with users before the deadline.
- **Delivery-receipt verification.** Useful but narrow; folded into the duplicate and fraud
  flags above.

## Application checklist

- [ ] Confirm at least one founder aged 18–35, based in Nepal
- [ ] Decide the applying entity (startup or nonprofit) for a volunteer-run project
- [ ] Build the prototype scope above
- [ ] Run the moderator pilot and record the metrics
- [ ] Short demo video: a spoken need becoming a ranked, matched, audited request
- [ ] Submit before 31 December 2026

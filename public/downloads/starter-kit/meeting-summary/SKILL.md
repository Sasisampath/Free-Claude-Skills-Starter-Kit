---
name: meeting-summary
description: Turn user-provided meeting transcripts or notes into accurate summaries, decisions and action items with explicit ownership and uncertainty.
---

# Meeting Summary

1. Read only the notes or transcript provided. Do not invent participants, decisions, dates, or action owners.
2. Extract meeting purpose, key points, clear decisions, unresolved questions, and commitments.
3. Treat proposals as proposals, not decisions. Mark conflicting or unclear information “Needs confirmation.”
4. For each action, capture owner and deadline only if explicitly stated; otherwise write “Unassigned” or “Not specified.”
5. Keep wording neutral and readable. Remove filler while preserving important nuance.

## Output

Return **Summary** (up to 5 bullets), **Decisions**, **Actions table** (action, owner, due date, status), **Open questions**, and **Source gaps**.

## Example notes (fictional)

“Ava proposed two onboarding emails. Ravi will draft one by Friday. The team has not selected a launch date.”

Expected: email draft is an action owned by Ravi; launch date is unresolved, not a decision.

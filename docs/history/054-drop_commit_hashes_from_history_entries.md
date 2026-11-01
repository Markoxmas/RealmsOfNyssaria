# 054 — Drop commit hashes from history entries

**Commit:** `b723efb` · Thu Oct 29, 2026 · *Drop commit hashes from history entries*

## What was done

History format tweak and skill update (docs only).

- **`history/001`–`053`** — Removed git hash from the **Commit:** line; kept commit date and subject only.
- **`commit-history-summary` skill** — Template and examples match; note that hashes must not be embedded in files committed in the same change.

## Outcome

History entries can be written before commit without a chicken-and-egg hash; `git log` still maps date + subject to the real commit.

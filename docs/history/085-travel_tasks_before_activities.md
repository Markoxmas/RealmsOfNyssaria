# 085 — Travel tasks before activities

**Commit:** · Mon Dec 14, 2026 · *Queue timed travel when activities start at another map tile.*

## What was done

- **`travel` tasks** — Manhattan tile distance, duration from **travel speed** (squares/hour); chained before gather/battle/dungeon/boss from map place screens.
- **Projected position** — Uses queued travel/activities so palm logs then monkey fights insert one travel leg correctly.
- **`travelArrived`** — Updates **`character.mapLocation`** when travel completes; Tasks UI row + persistence validation.
- **Tests** — Distance/duration, projection, reducer prepends travel before battle.
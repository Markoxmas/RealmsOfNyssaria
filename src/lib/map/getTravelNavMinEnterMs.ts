import type { TravelNavCell } from '@/types/map/travelNavCell'

/** Smallest positive enter time on any intermediate-passable tile (A* heuristic unit). */
export function getTravelNavMinEnterMs(navGrid: Record<string, TravelNavCell>): number {
  let minEnterMs = Number.POSITIVE_INFINITY

  for (const cell of Object.values(navGrid)) {
    if (!cell.traversable || cell.enterMs <= 0) {
      continue
    }
    if (cell.enterMs < minEnterMs) {
      minEnterMs = cell.enterMs
    }
  }

  return Number.isFinite(minEnterMs) ? minEnterMs : 1
}

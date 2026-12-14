const MS_PER_HOUR = 3_600_000

/** Duration to cross tile squares at travel speed (squares per hour). */
export function getTravelDurationMs(distanceSquares: number, travelSpeed: number): number {
  if (distanceSquares <= 0) {
    return 0
  }

  const speed = travelSpeed > 0 ? travelSpeed : 1
  return Math.round((distanceSquares * MS_PER_HOUR) / speed)
}
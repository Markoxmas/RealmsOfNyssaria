export function formatPetCollectCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000))
  const minutes = Math.floor(totalSec / 60)
  const seconds = totalSec % 60

  if (minutes > 0) {
    return `${minutes}:${String(seconds).padStart(2, '0')}`
  }

  return `${seconds}s`
}
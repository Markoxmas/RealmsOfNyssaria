export function formatDurationMs(durationMs: number): string {
  if (durationMs % 1000 === 0) {
    return `${durationMs / 1000}s`
  }

  return `${(durationMs / 1000).toFixed(1)}s`
}

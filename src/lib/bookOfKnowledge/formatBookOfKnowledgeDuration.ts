export function formatBookOfKnowledgeDuration(ms: number): string {
  if (ms < 1000) {
    return `${ms}ms`
  }

  const seconds = ms / 1000
  return seconds % 1 === 0 ? `${seconds}s` : `${seconds.toFixed(1)}s`
}

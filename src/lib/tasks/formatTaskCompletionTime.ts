export function formatTaskCompletionTime(timestampMs: number): string {
  return new Date(timestampMs).toLocaleString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

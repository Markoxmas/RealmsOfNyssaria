export function upgradeActionButtonClassName(enabled: boolean): string {
  const base =
    'rounded-sm border px-4 py-2 text-sm transition-colors'

  if (enabled) {
    return `${base} border-amber-700/60 bg-amber-900/40 text-amber-50 hover:bg-amber-800/50`
  }

  return `${base} cursor-not-allowed border-stone-700 bg-stone-800/40 text-stone-500`
}
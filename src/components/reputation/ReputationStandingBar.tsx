type ReputationStandingBarProps = {
  currentIntoTier: number
  neededForTier: number
  isMaxLevel: boolean
  ariaLabel: string
}

export function ReputationStandingBar({
  currentIntoTier,
  neededForTier,
  isMaxLevel,
  ariaLabel,
}: ReputationStandingBarProps) {
  const safeNeeded = Math.max(neededForTier, 1)
  const percent = isMaxLevel ? 100 : Math.min(100, Math.round((currentIntoTier / safeNeeded) * 100))

  return (
    <div
      className="h-2 overflow-hidden rounded-sm bg-stone-800"
      role="progressbar"
      aria-valuenow={isMaxLevel ? safeNeeded : currentIntoTier}
      aria-valuemin={0}
      aria-valuemax={safeNeeded}
      aria-label={ariaLabel}
    >
      <div
        className={`h-full transition-[width] duration-300 ${
          isMaxLevel ? 'bg-emerald-500/90' : 'bg-sky-700/80'
        }`}
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}
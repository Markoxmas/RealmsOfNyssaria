type AchievementProgressBarProps = {
  current: number
  target: number
  isUnlocked: boolean
  label?: string
}

export function AchievementProgressBar({
  current,
  target,
  isUnlocked,
  label,
}: AchievementProgressBarProps) {
  const safeTarget = Math.max(target, 1)
  const percent = Math.min(100, Math.round((current / safeTarget) * 100))

  return (
    <div className="flex flex-col gap-1">
      {label ? (
        <div className="flex items-center justify-between text-xs text-stone-400">
          <span>{label}</span>
          <span>
            {current} / {target}
          </span>
        </div>
      ) : null}
      <div
        className="h-2 overflow-hidden rounded-sm bg-stone-800"
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={0}
        aria-valuemax={target}
        aria-label={label}
      >
        <div
          className={`h-full transition-[width] duration-300 ${
            isUnlocked ? 'bg-amber-500/90' : 'bg-amber-700/70'
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
type CharacterExpBarProps = {
  level: number
  exp: number
  expToLevel: number
  atMaxLevel?: boolean
}

export function CharacterExpBar({ level, exp, expToLevel, atMaxLevel = false }: CharacterExpBarProps) {
  if (atMaxLevel) {
    return <p className="text-sm text-stone-400">Level {level}</p>
  }

  const fraction = expToLevel > 0 ? exp / expToLevel : 0
  const percent = Math.min(100, Math.max(0, fraction * 100))
  const label = `${exp}/${expToLevel}`

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="text-stone-400">Level {level}</span>
        <span className="text-stone-200 tabular-nums">{label}</span>
      </div>
      <div
        className="h-3 overflow-hidden rounded-sm bg-stone-800"
        role="progressbar"
        aria-label="Experience"
        aria-valuemin={0}
        aria-valuemax={expToLevel}
        aria-valuenow={exp}
      >
        <div className="h-full bg-yellow-500/90" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}
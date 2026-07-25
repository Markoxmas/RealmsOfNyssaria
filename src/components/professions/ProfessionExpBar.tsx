type ProfessionExpBarProps = {
  exp: number
  expToLevel: number
}

export function ProfessionExpBar({ exp, expToLevel }: ProfessionExpBarProps) {
  const fraction = expToLevel > 0 ? exp / expToLevel : 1
  const percent = Math.min(100, Math.max(0, fraction * 100))
  const label = `${exp}/${expToLevel}`

  return (
    <div className="flex flex-col gap-1">
      <div
        className="h-3 overflow-hidden rounded-sm bg-stone-800"
        role="progressbar"
        aria-label="Profession experience"
        aria-valuemin={0}
        aria-valuemax={expToLevel}
        aria-valuenow={exp}
      >
        <div className="h-full bg-emerald-700/85" style={{ width: `${percent}%` }} />
      </div>
      <p className="text-sm text-stone-300 tabular-nums">{label}</p>
    </div>
  )
}

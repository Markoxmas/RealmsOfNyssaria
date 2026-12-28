type CharacterResourceBarProps = {
  label: string
  resource: number
  totalResource: number
  barColor: string
}

export function CharacterResourceBar({
  label,
  resource,
  totalResource,
  barColor,
}: CharacterResourceBarProps) {
  const fraction = totalResource > 0 ? resource / totalResource : 0
  const percent = Math.min(100, Math.max(0, fraction * 100))
  const valueLabel = `${resource}/${totalResource}`

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="text-stone-400">{label}</span>
        <span className="text-stone-200 tabular-nums">{valueLabel}</span>
      </div>
      <div
        className="h-3 overflow-hidden rounded-sm bg-stone-800"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={totalResource}
        aria-valuenow={resource}
      >
        <div className="h-full opacity-90" style={{ width: `${percent}%`, backgroundColor: barColor }} />
      </div>
    </div>
  )
}
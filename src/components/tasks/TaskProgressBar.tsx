type TaskProgressBarProps = {
  fraction: number
  label: string
}

export function TaskProgressBar({ fraction, label }: TaskProgressBarProps) {
  const percent = Math.min(100, Math.max(0, fraction * 100))

  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs text-stone-500">{label}</span>
      <div
        className="h-2 overflow-hidden rounded-sm bg-stone-800"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percent)}
      >
        <div
          className="h-full bg-amber-600/80"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}

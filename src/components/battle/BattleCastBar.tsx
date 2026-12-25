import type { BattleCastPlayback } from '@/types/battle/battleSkillPlaybackState'

type BattleCastBarProps = {
  casting: BattleCastPlayback | null
}

export function BattleCastBar({ casting }: BattleCastBarProps) {
  const progressPercent = casting ? Math.round(casting.progress * 100) : 0

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-baseline justify-between gap-3 text-xs">
        <span className="text-stone-400">Cast</span>
        <span className="truncate text-amber-100">{casting ? casting.skillName : '—'}</span>
      </div>
      <div
        className="h-3 overflow-hidden rounded-sm border border-amber-900/50 bg-stone-900"
        role="progressbar"
        aria-label="Casting"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progressPercent}
      >
        <div
          className="h-full bg-amber-500/90 transition-[width] duration-75"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  )
}

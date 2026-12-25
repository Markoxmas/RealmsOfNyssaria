import type { BattleCastPlayback } from '@/types/battle/battleSkillPlaybackState'

type BattleCastBarProps = {
  casting: BattleCastPlayback | null
}

export function BattleCastBar({ casting }: BattleCastBarProps) {
  const fillRatio = casting
    ? casting.isChanneling
      ? 1 - casting.progress
      : casting.progress
    : 0
  const progressPercent = Math.round(fillRatio * 100)
  const fillSessionKey = casting ? `${casting.startedAt}-${casting.skillId}` : 'idle'
  const progressLabel = casting
    ? casting.isChanneling
      ? `Channeling ${casting.skillName}`
      : `Casting ${casting.skillName}`
    : 'Casting'
  const isActive = casting !== null

  return (
    <div
      className={`flex flex-col gap-1${isActive ? '' : ' invisible'}`}
      aria-hidden={!isActive}
    >
      <p className="min-h-4 truncate text-xs text-amber-100">
        {casting?.skillName ?? '\u00A0'}
      </p>
      <div
        className="h-3 overflow-hidden rounded-sm border border-amber-900/50 bg-stone-900"
        role="progressbar"
        aria-label={progressLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progressPercent}
      >
        <div
          key={fillSessionKey}
          className="h-full bg-amber-500/90 transition-[width] duration-75"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  )
}

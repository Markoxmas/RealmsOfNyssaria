import { formatSkillCooldownSeconds } from '@/lib/battle/formatSkillCooldownSeconds'
import { skillIconUrl } from '@/lib/skills/skillIconUrl'
import type { BattleDotPlayback } from '@/types/battle/battleDotPlayback'

type BattleDotIconProps = {
  dot: BattleDotPlayback
}

export function BattleDotIcon({ dot }: BattleDotIconProps) {
  const remainingLabel = formatSkillCooldownSeconds(dot.remainingMs)

  return (
    <div
      className="relative flex size-8 items-center justify-center overflow-hidden rounded-sm border border-stone-600/80 bg-stone-950/80"
      aria-label={`${dot.skillName}${remainingLabel ? `, ${remainingLabel} seconds remaining` : ''}`}
      title={dot.skillName}
    >
      <img src={skillIconUrl(dot.icon)} alt="" className="size-7 object-contain" />
      {remainingLabel ? (
        <span className="absolute inset-x-0 bottom-0 bg-black/60 text-center text-[10px] font-semibold tabular-nums leading-3 text-amber-50">
          {remainingLabel}
        </span>
      ) : null}
    </div>
  )
}

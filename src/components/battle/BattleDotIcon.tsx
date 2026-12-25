import { SkillHoverTooltip } from '@/components/skills/SkillHoverTooltip'
import { defaultSkillsById } from '@/config/default/loaders/skills'
import { formatSkillCooldownSeconds } from '@/lib/battle/formatSkillCooldownSeconds'
import { skillIconUrl } from '@/lib/skills/skillIconUrl'
import type { BattleDotPlayback } from '@/types/battle/battleDotPlayback'

type BattleDotIconProps = {
  dot: BattleDotPlayback
}

export function BattleDotIcon({ dot }: BattleDotIconProps) {
  const skill = defaultSkillsById[dot.skillId]
  const remainingLabel = formatSkillCooldownSeconds(dot.remainingMs)

  const icon = (
    <div
      className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-sm border border-stone-600/80 bg-stone-950/80"
      aria-label={`${dot.skillName}${remainingLabel ? `, ${remainingLabel} seconds remaining` : ''}`}
    >
      <img src={skillIconUrl(dot.icon)} alt="" className="size-7 object-contain" />
      {remainingLabel ? (
        <span className="absolute inset-x-0 bottom-0 bg-black/60 text-center text-[10px] font-semibold tabular-nums leading-3 text-amber-50">
          {remainingLabel}
        </span>
      ) : null}
    </div>
  )

  if (!skill) {
    return icon
  }

  return (
    <SkillHoverTooltip skill={skill} className="inline-flex shrink-0">
      {icon}
    </SkillHoverTooltip>
  )
}

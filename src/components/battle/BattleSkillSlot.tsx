import { SkillHoverTooltip } from '@/components/skills/SkillHoverTooltip'
import { defaultSkillsById } from '@/config/default/loaders/skills'
import { formatSkillCooldownSeconds } from '@/lib/battle/formatSkillCooldownSeconds'
import { skillIconUrl } from '@/lib/skills/skillIconUrl'
import type { BattleSkillSlotPlayback } from '@/types/battle/battleSkillPlaybackState'

type BattleSkillSlotProps = {
  slot: BattleSkillSlotPlayback
  slotNumber: number
}

export function BattleSkillSlot({ slot, slotNumber }: BattleSkillSlotProps) {
  const skill = slot.skillId ? defaultSkillsById[slot.skillId] : undefined
  const cooldownLabel = formatSkillCooldownSeconds(slot.cooldownRemainingMs)
  const onCooldown = cooldownLabel !== null

  const slotContent = (
    <div
      className={`relative flex size-14 items-center justify-center overflow-hidden rounded-sm border bg-stone-950/80 ${
        slot.isCasting
          ? 'border-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.45)]'
          : 'border-stone-700/80'
      }`}
      aria-label={
        skill
          ? `${skill.name}${cooldownLabel ? `, ${cooldownLabel} seconds remaining` : ''}`
          : `Empty skill slot ${slotNumber}`
      }
    >
      {skill ? (
        <img
          src={skillIconUrl(skill.icon)}
          alt=""
          className={`size-12 object-contain ${onCooldown ? 'opacity-40 grayscale' : ''}`}
        />
      ) : null}
      {onCooldown ? (
        <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-lg font-semibold tabular-nums text-amber-50">
          {cooldownLabel}
        </span>
      ) : null}
    </div>
  )

  if (!skill) {
    return slotContent
  }

  return (
    <SkillHoverTooltip skill={skill} className="inline-flex">
      {slotContent}
    </SkillHoverTooltip>
  )
}

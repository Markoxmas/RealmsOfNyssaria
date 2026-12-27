import { formatCharacterStatBonusTooltipLine } from '@/lib/items/formatCharacterStatBonus'
import { formatSkillTreeStatBonusLine } from '@/lib/skills/formatSkillTreeStatBonusLine'
import type { CharacterStatBonus } from '@/types/character/characterStatBonus'

type SkillTreeStatBonusTooltipPanelProps = {
  name: string
  description: string
  rank: number
  maxRanks: number
  statBonuses: CharacterStatBonus[]
  requirementText?: string
}

export function SkillTreeStatBonusTooltipPanel({
  name,
  description,
  rank,
  maxRanks,
  statBonuses,
  requirementText,
}: SkillTreeStatBonusTooltipPanelProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <p className="font-serif text-base text-amber-50">{name}</p>
      <p className="text-sm text-stone-400">
        Stat bonus · Rank {rank}/{maxRanks}
      </p>
      <p className="text-sm text-stone-300">{description}</p>
      <ul className="flex flex-col gap-0.5 text-sm text-amber-100/90">
        {statBonuses.map((bonus) => (
          <li key={bonus.stat}>Each point: {formatCharacterStatBonusTooltipLine(bonus)}</li>
        ))}
      </ul>
      {rank > 0 ? (
        <ul className="flex flex-col gap-0.5 text-sm text-stone-300">
          {statBonuses.map((bonus) => (
            <li key={`current-${bonus.stat}`}>
              Current: {formatSkillTreeStatBonusLine(bonus, rank)}
            </li>
          ))}
        </ul>
      ) : null}
      {requirementText ? <p className="text-sm text-red-400">{requirementText}</p> : null}
    </div>
  )
}

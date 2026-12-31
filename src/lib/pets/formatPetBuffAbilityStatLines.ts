import { characterBonusStatLabel } from '@/lib/character/characterBonusStatLabel'
import { characterKillRewardRateLabel } from '@/lib/character/characterKillRewardRateLabel'
import { characterRatingStatLabel } from '@/lib/character/characterRatingStatLabel'
import type { CharacterBonusStatId } from '@/types/character/characterBonusStatId'
import type { PetBuffAbility } from '@/types/pets/petBuffAbility'

const fractionalBonusStatIds = new Set<CharacterBonusStatId>([
  'critRate',
  'critDamage',
  'atkSpeed',
  'absorb',
  'bloodsuck',
])

function formatPercentBonus(stat: CharacterBonusStatId, value: number): string {
  const percent = Math.round(value * 1000) / 10
  return `+${percent}% ${characterBonusStatLabel(stat)}`
}

function formatFlatBonus(stat: CharacterBonusStatId, value: number): string {
  const formatted =
    Number.isInteger(value) || Math.abs(value - Math.round(value)) < 0.0001
      ? String(Math.round(value))
      : String(value)
  return `+${formatted} ${characterBonusStatLabel(stat)}`
}

export function formatPetBuffAbilityStatLines(ability: PetBuffAbility): string[] {
  const lines: string[] = []

  for (const bonus of ability.bonuses ?? []) {
    const usePercent =
      fractionalBonusStatIds.has(bonus.stat) && Math.abs(bonus.value) > 0 && Math.abs(bonus.value) < 1
    lines.push(
      usePercent ? formatPercentBonus(bonus.stat, bonus.value) : formatFlatBonus(bonus.stat, bonus.value),
    )
  }

  for (const modifier of ability.rewardModifiers ?? []) {
    const percent = Math.round(modifier.value * 1000) / 10
    lines.push(`+${percent}% ${characterKillRewardRateLabel(modifier.stat)}`)
  }

  for (const rating of ability.ratings ?? []) {
    const formatted =
      Number.isInteger(rating.value) || Math.abs(rating.value - Math.round(rating.value)) < 0.0001
        ? String(Math.round(rating.value))
        : String(rating.value)
    lines.push(`+${formatted} ${characterRatingStatLabel(rating.stat)}`)
  }

  return lines
}
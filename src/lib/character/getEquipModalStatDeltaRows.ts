import { buildCharacterWithEquipmentSlotReplacement } from '@/lib/character/buildCharacterWithEquipmentSlotReplacement'
import { createEmptyCharacterBonusStatTotals } from '@/lib/character/createEmptyCharacterBonusStatTotals'
import {
  formatEquipModalIntegerDelta,
  formatEquipModalIntegerValue,
  formatEquipModalPercentDelta,
  formatEquipModalPercentValue,
} from '@/lib/character/formatEquipModalStatDelta'
import { getCharacterEquipComparisonValues } from '@/lib/character/getCharacterEquipComparisonValues'
import { cloneItem } from '@/lib/items/cloneItem'
import type { Character } from '@/types/character/character'
import type { CharacterBonusStatTotals } from '@/types/character/characterBonusStatTotals'
import type { CharacterEquipComparisonValues } from '@/types/character/characterEquipComparisonValues'
import type { EquipModalStatDeltaDirection } from '@/types/character/equipModalStatDeltaRow'
import type { EquipModalStatDeltaRow } from '@/types/character/equipModalStatDeltaRow'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'
import type { WornItem } from '@/types/items/wornItem'

type ComparisonField = {
  label: string
  kind: 'integer' | 'percent'
  read: (values: CharacterEquipComparisonValues) => number
}

const comparisonFields: ComparisonField[] = [
  { label: 'STR', kind: 'integer', read: (values) => values.str },
  { label: 'STA', kind: 'integer', read: (values) => values.sta },
  { label: 'INT', kind: 'integer', read: (values) => values.int },
  { label: 'DEX', kind: 'integer', read: (values) => values.dex },
  { label: 'ATK', kind: 'integer', read: (values) => values.atk },
  { label: 'DEF', kind: 'integer', read: (values) => values.def },
  { label: 'Max HP', kind: 'integer', read: (values) => values.totalHp },
  { label: 'Crit rate', kind: 'percent', read: (values) => values.critRate },
  { label: 'Crit damage', kind: 'percent', read: (values) => values.critDamage },
  { label: 'Block rate', kind: 'percent', read: (values) => values.blockRate },
  { label: 'Absorb', kind: 'percent', read: (values) => values.absorb },
  { label: 'Bloodsuck', kind: 'percent', read: (values) => values.bloodsuck },
  { label: 'Attack speed', kind: 'percent', read: (values) => values.atkSpeed },
  { label: 'Travel speed', kind: 'integer', read: (values) => values.travelSpeed },
]

function deltaDirection(delta: number): EquipModalStatDeltaDirection {
  if (delta > 0) {
    return 'up'
  }

  if (delta < 0) {
    return 'down'
  }

  return 'none'
}

function buildRow(
  field: ComparisonField,
  before: number,
  after: number,
): EquipModalStatDeltaRow | null {
  const delta = after - before
  if (before === 0 && after === 0 && delta === 0) {
    return null
  }

  if (field.kind === 'integer') {
    return {
      label: field.label,
      afterDisplay: formatEquipModalIntegerValue(after),
      deltaDisplay: formatEquipModalIntegerDelta(delta),
      deltaDirection: deltaDirection(delta),
    }
  }

  return {
    label: field.label,
    afterDisplay: formatEquipModalPercentValue(after),
    deltaDisplay: formatEquipModalPercentDelta(delta),
    deltaDirection: deltaDirection(delta),
  }
}

export type GetEquipModalStatDeltaRowsParams = {
  character: Character
  slotId: EquipmentSlotId
  candidateItem: WornItem
  extraBonuses?: CharacterBonusStatTotals
}

/** Compares current loadout vs wearing the candidate in the target slot. */
export function getEquipModalStatDeltaRows(
  params: GetEquipModalStatDeltaRowsParams,
): EquipModalStatDeltaRow[] {
  const extraBonuses = params.extraBonuses ?? createEmptyCharacterBonusStatTotals()
  const before = getCharacterEquipComparisonValues(params.character, extraBonuses)
  const clonedCandidate = cloneItem(params.candidateItem)
  if (clonedCandidate.type !== 'equipment') {
    return []
  }

  const afterCharacter = buildCharacterWithEquipmentSlotReplacement(
    params.character,
    params.slotId,
    clonedCandidate,
  )
  const after = getCharacterEquipComparisonValues(afterCharacter, extraBonuses)

  return comparisonFields.flatMap((field) => {
    const row = buildRow(field, field.read(before), field.read(after))
    return row ? [row] : []
  })
}
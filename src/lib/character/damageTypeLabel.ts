import type { DamageType } from '@/types/character/damageType'

const damageTypeLabels: Record<DamageType, string> = {
  physical: 'Physical',
  magical: 'Magical',
  ranged: 'Ranged',
}

export function damageTypeLabel(damageType: DamageType): string {
  return damageTypeLabels[damageType]
}

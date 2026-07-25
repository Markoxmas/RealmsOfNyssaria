export type EquipmentTooltipRestriction = {
  label: string
  /** False when the character does not meet the requirement. */
  met: boolean
}

export type EquipmentTooltipContent = {
  name: string
  stats: string[]
  classRestriction?: EquipmentTooltipRestriction
  levelRestriction?: EquipmentTooltipRestriction
}

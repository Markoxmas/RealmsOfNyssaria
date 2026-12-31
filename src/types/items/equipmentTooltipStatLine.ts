import type { EquipModalStatDeltaDirection } from '@/types/character/equipModalStatDeltaRow'

export type EquipmentTooltipStatLine = {
  text: string
  deltaText?: string
  deltaDirection?: EquipModalStatDeltaDirection
}
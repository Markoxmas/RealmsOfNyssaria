import { equipmentSlotLabel } from '@/lib/character/equipmentSlotLabel'
import type { EquipmentSlot } from '@/types/character/equipmentSlot'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'

type CharacterEquipmentSlotProps = {
  slotId: EquipmentSlotId
  slot: EquipmentSlot
}

export function CharacterEquipmentSlot({ slotId, slot }: CharacterEquipmentSlotProps) {
  const label = equipmentSlotLabel(slotId)
  const isEmpty = slot === null

  return (
    <div className="flex w-16 flex-col items-center gap-1">
      <div
        className="flex aspect-square w-full items-center justify-center rounded-sm border border-stone-700/70 bg-stone-950/40"
        aria-label={isEmpty ? `${label}, empty` : label}
      />
      <span className="text-center text-[10px] leading-tight text-stone-400">{label}</span>
    </div>
  )
}

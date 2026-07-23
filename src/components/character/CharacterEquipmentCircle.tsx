import { CharacterEquipmentSlot } from '@/components/character/CharacterEquipmentSlot'
import {
  equipmentBottomSlotIds,
  equipmentLeftSlotIds,
  equipmentRightSlotIds,
  equipmentTopSlotIds,
} from '@/lib/character/equipmentSlotIds'
import type { CharacterEquipment } from '@/types/character/characterEquipment'

type CharacterEquipmentCircleProps = {
  equipment: CharacterEquipment
}

export function CharacterEquipmentCircle({ equipment }: CharacterEquipmentCircleProps) {
  const [head, shoulder, cloak, trinket] = equipmentLeftSlotIds
  const [chest, hands, legs, shoes] = equipmentRightSlotIds

  return (
    <div
      className="mx-auto grid w-full max-w-md grid-cols-[auto_minmax(0,1fr)_auto] grid-rows-6 items-center justify-items-center gap-x-2 gap-y-2 sm:gap-x-3"
      aria-label="Equipment"
    >
      <div aria-hidden="true" />
      <div className="flex justify-center gap-2 sm:gap-3">
        {equipmentTopSlotIds.map((slotId) => (
          <CharacterEquipmentSlot key={slotId} slotId={slotId} slot={equipment[slotId]} />
        ))}
      </div>
      <div aria-hidden="true" />

      <CharacterEquipmentSlot slotId={head} slot={equipment[head]} />
      <div
        className="row-span-4 flex items-center justify-center self-stretch"
        aria-hidden="true"
      >
        <div className="aspect-square h-full max-h-40 w-auto max-w-full rounded-full border border-dashed border-stone-700/50 bg-stone-950/20" />
      </div>
      <CharacterEquipmentSlot slotId={chest} slot={equipment[chest]} />

      <CharacterEquipmentSlot slotId={shoulder} slot={equipment[shoulder]} />
      <CharacterEquipmentSlot slotId={hands} slot={equipment[hands]} />

      <CharacterEquipmentSlot slotId={cloak} slot={equipment[cloak]} />
      <CharacterEquipmentSlot slotId={legs} slot={equipment[legs]} />

      <CharacterEquipmentSlot slotId={trinket} slot={equipment[trinket]} />
      <CharacterEquipmentSlot slotId={shoes} slot={equipment[shoes]} />

      <div aria-hidden="true" />
      <div className="flex justify-center gap-2 sm:gap-3">
        {equipmentBottomSlotIds.map((slotId) => (
          <CharacterEquipmentSlot key={slotId} slotId={slotId} slot={equipment[slotId]} />
        ))}
      </div>
      <div aria-hidden="true" />
    </div>
  )
}

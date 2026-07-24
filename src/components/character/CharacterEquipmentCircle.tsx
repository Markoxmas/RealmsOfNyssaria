import { CharacterEquipmentSlot } from '@/components/character/CharacterEquipmentSlot'
import {
  equipmentBottomSlotIds,
  equipmentLeftSlotIds,
  equipmentRightSlotIds,
  equipmentTopSlotIds,
} from '@/lib/character/equipmentSlotIds'
import type { CharacterEquipment } from '@/types/character/characterEquipment'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'

type CharacterEquipmentCircleProps = {
  equipment: CharacterEquipment
  onSelectSlot: (slotId: EquipmentSlotId) => void
}

export function CharacterEquipmentCircle({
  equipment,
  onSelectSlot,
}: CharacterEquipmentCircleProps) {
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
          <CharacterEquipmentSlot
            key={slotId}
            slotId={slotId}
            slot={equipment[slotId]}
            onSelect={onSelectSlot}
          />
        ))}
      </div>
      <div aria-hidden="true" />

      <CharacterEquipmentSlot slotId={head} slot={equipment[head]} onSelect={onSelectSlot} />
      <div
        className="row-span-4 flex items-center justify-center self-stretch"
        aria-hidden="true"
      >
        <div className="aspect-square h-full max-h-40 w-auto max-w-full rounded-full border border-dashed border-stone-700/50 bg-stone-950/20" />
      </div>
      <CharacterEquipmentSlot slotId={chest} slot={equipment[chest]} onSelect={onSelectSlot} />

      <CharacterEquipmentSlot
        slotId={shoulder}
        slot={equipment[shoulder]}
        onSelect={onSelectSlot}
      />
      <CharacterEquipmentSlot slotId={hands} slot={equipment[hands]} onSelect={onSelectSlot} />

      <CharacterEquipmentSlot slotId={cloak} slot={equipment[cloak]} onSelect={onSelectSlot} />
      <CharacterEquipmentSlot slotId={legs} slot={equipment[legs]} onSelect={onSelectSlot} />

      <CharacterEquipmentSlot
        slotId={trinket}
        slot={equipment[trinket]}
        onSelect={onSelectSlot}
      />
      <CharacterEquipmentSlot slotId={shoes} slot={equipment[shoes]} onSelect={onSelectSlot} />

      <div aria-hidden="true" />
      <div className="flex justify-center gap-2 sm:gap-3">
        {equipmentBottomSlotIds.map((slotId) => (
          <CharacterEquipmentSlot
            key={slotId}
            slotId={slotId}
            slot={equipment[slotId]}
            onSelect={onSelectSlot}
          />
        ))}
      </div>
      <div aria-hidden="true" />
    </div>
  )
}

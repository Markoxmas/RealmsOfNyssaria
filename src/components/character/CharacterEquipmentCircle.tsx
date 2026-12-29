import { CharacterEquipmentSlot } from '@/components/character/CharacterEquipmentSlot'
import { CharacterMountSlot } from '@/components/character/CharacterMountSlot'
import { CharacterPortrait } from '@/components/character/CharacterPortrait'
import {
  equipmentBottomSlotIds,
  equipmentLeftSlotIds,
  equipmentMountSlotId,
  equipmentRightSlotIds,
  equipmentTopSlotIds,
} from '@/lib/character/equipmentSlotIds'
import type { CharacterClassId } from '@/types/character/characterClassId'
import type { CharacterEquipment } from '@/types/character/characterEquipment'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'
import type { Mount } from '@/types/mounts/mount'

type CharacterEquipmentCircleProps = {
  classId: CharacterClassId
  equipment: CharacterEquipment
  activeMount: Mount | undefined
  onSelectSlot: (slotId: EquipmentSlotId) => void
}

export function CharacterEquipmentCircle({
  classId,
  equipment,
  activeMount,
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
      <div className="row-span-4 flex items-center justify-center self-stretch">
        <CharacterPortrait classId={classId} />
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
        {equipmentBottomSlotIds.map((slotId) =>
          slotId === equipmentMountSlotId ? (
            <CharacterMountSlot key={slotId} mount={activeMount} />
          ) : (
            <CharacterEquipmentSlot
              key={slotId}
              slotId={slotId}
              slot={equipment[slotId]}
              onSelect={onSelectSlot}
            />
          ),
        )}
      </div>
      <div aria-hidden="true" />
    </div>
  )
}
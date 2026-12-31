import type { DragEvent } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { defaultPetsById } from '@/config/default/loaders/pets'
import { petLoadoutDropped, selectPetLoadout } from '@/features/pets/petsSlice'
import { getPetAssetUrl } from '@/lib/pets/getPetAssetUrl'
import { parsePetDragPayload, serializePetDragPayload } from '@/lib/pets/parsePetDragPayload'
import { petLoadoutSlotCount } from '@/types/pets/petLoadoutSlotCount'
import { petDragPayloadMimeType } from '@/types/pets/petDragPayload'

type PetLoadoutBarProps = {
  selectedSlotIndex: number | null
  onSelectSlotIndex: (slotIndex: number | null) => void
}

export function PetLoadoutBar({ selectedSlotIndex, onSelectSlotIndex }: PetLoadoutBarProps) {
  const dispatch = useAppDispatch()
  const loadout = useAppSelector(selectPetLoadout)

  function handleBarDragOver(event: DragEvent) {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }

  function handleBarDrop(event: DragEvent) {
    event.preventDefault()
    const drag = parsePetDragPayload(event.dataTransfer.getData(petDragPayloadMimeType))
    if (!drag) {
      return
    }
    dispatch(petLoadoutDropped({ drag, target: { kind: 'bar' } }))
  }

  return (
    <section aria-label="Active pet slots">
      <h2 className="mb-2 text-xs font-medium tracking-wide text-stone-500 uppercase">
        Active companions (3)
      </h2>
      <div
        className="flex flex-wrap gap-3 rounded-sm border border-dashed border-stone-700/80 bg-stone-950/30 p-3"
        onDragOver={handleBarDragOver}
        onDrop={handleBarDrop}
      >
        {Array.from({ length: petLoadoutSlotCount }, (_, slotIndex) => (
          <PetLoadoutSlotCell
            key={slotIndex}
            slotIndex={slotIndex}
            petId={loadout[slotIndex]}
            selected={selectedSlotIndex === slotIndex}
            onSelectSlotIndex={onSelectSlotIndex}
          />
        ))}
      </div>
    </section>
  )
}

type PetLoadoutSlotCellProps = {
  slotIndex: number
  petId: string | null
  selected: boolean
  onSelectSlotIndex: (slotIndex: number | null) => void
}

function PetLoadoutSlotCell({
  slotIndex,
  petId,
  selected,
  onSelectSlotIndex,
}: PetLoadoutSlotCellProps) {
  const dispatch = useAppDispatch()
  const pet = petId ? defaultPetsById[petId] : undefined

  function handleDragOver(event: DragEvent) {
    event.preventDefault()
    event.stopPropagation()
    event.dataTransfer.dropEffect = 'move'
  }

  function handleDrop(event: DragEvent) {
    event.preventDefault()
    event.stopPropagation()
    const drag = parsePetDragPayload(event.dataTransfer.getData(petDragPayloadMimeType))
    if (!drag) {
      return
    }
    dispatch(petLoadoutDropped({ drag, target: { kind: 'slot', slotIndex } }))
    onSelectSlotIndex(slotIndex)
  }

  function handleDragStart(event: DragEvent) {
    if (!pet) {
      return
    }
    event.dataTransfer.setData(
      petDragPayloadMimeType,
      serializePetDragPayload({ source: 'loadout', petId: pet.id, slotIndex }),
    )
    event.dataTransfer.effectAllowed = 'move'
  }

  if (pet) {
    return (
      <div onDragOver={handleDragOver} onDrop={handleDrop} className="flex">
        <button
          type="button"
          draggable
          onDragStart={handleDragStart}
          onClick={() => onSelectSlotIndex(slotIndex)}
          aria-current={selected ? 'true' : undefined}
          aria-label={`${pet.name}, slot ${slotIndex + 1}`}
          className={[
            'flex size-20 cursor-grab flex-col items-center justify-center gap-1 rounded-sm border bg-stone-900/80 p-1 transition-colors active:cursor-grabbing',
            selected
              ? 'border-amber-600/80 ring-1 ring-amber-700/50'
              : 'border-stone-700/70 hover:border-amber-800/40',
          ].join(' ')}
        >
          <img
            src={getPetAssetUrl(pet)}
            alt=""
            className="size-14 object-contain pointer-events-none"
            draggable={false}
          />
        </button>
      </div>
    )
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className="flex size-20 items-center justify-center rounded-sm border border-stone-700/50 bg-stone-950/50 text-xs text-stone-600"
      aria-label={`Empty pet slot ${slotIndex + 1}`}
    >
      Slot
    </div>
  )
}
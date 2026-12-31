import type { DragEvent } from 'react'
import { getPetAssetUrl } from '@/lib/pets/getPetAssetUrl'
import { serializePetDragPayload } from '@/lib/pets/parsePetDragPayload'
import { petDragPayloadMimeType } from '@/types/pets/petDragPayload'
import type { Pet } from '@/types/pets/pet'
import type { PetLoadout } from '@/types/pets/petLoadout'

type PetListProps = {
  pets: Pet[]
  loadout: PetLoadout
  selectedPetId: string | null
  onSelectPetId: (petId: string) => void
}

export function PetList({ pets, loadout, selectedPetId, onSelectPetId }: PetListProps) {
  const slottedIds = new Set(loadout.filter((petId): petId is string => petId !== null))

  if (pets.length === 0) {
    return <p className="text-sm text-stone-500">No pets unlocked yet.</p>
  }

  return (
    <ul className="flex flex-col gap-1" aria-label="Owned pets">
      {pets.map((pet) => (
        <PetListItem
          key={pet.id}
          pet={pet}
          inLoadout={slottedIds.has(pet.id)}
          selected={pet.id === selectedPetId}
          onSelect={() => onSelectPetId(pet.id)}
        />
      ))}
    </ul>
  )
}

type PetListItemProps = {
  pet: Pet
  inLoadout: boolean
  selected: boolean
  onSelect: () => void
}

function PetListItem({ pet, inLoadout, selected, onSelect }: PetListItemProps) {
  function handleDragStart(event: DragEvent) {
    event.dataTransfer.setData(
      petDragPayloadMimeType,
      serializePetDragPayload({ source: 'roster', petId: pet.id }),
    )
    event.dataTransfer.effectAllowed = 'move'
  }

  return (
    <li>
      <button
        type="button"
        draggable
        onClick={onSelect}
        onDragStart={handleDragStart}
        className={[
          'flex w-full cursor-grab items-center gap-2 rounded-sm border px-2 py-2 text-left text-sm transition-colors active:cursor-grabbing',
          selected
            ? 'border-amber-600/80 bg-amber-950/50 text-amber-50'
            : inLoadout
              ? 'border-stone-700/50 bg-stone-950/20 text-stone-500 hover:bg-stone-900/40'
              : 'border-stone-700/70 bg-stone-950/40 text-stone-300 hover:bg-stone-900/50',
        ].join(' ')}
        aria-current={selected ? 'true' : undefined}
        aria-label={pet.name}
      >
        <img
          src={getPetAssetUrl(pet)}
          alt=""
          className="size-9 shrink-0 rounded-sm object-contain pointer-events-none"
          draggable={false}
        />
        <span className="min-w-0 truncate">{pet.name}</span>
      </button>
    </li>
  )
}
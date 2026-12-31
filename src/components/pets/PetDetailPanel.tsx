import { getPetAbilityLabel } from '@/lib/pets/getPetAbilityLabel'
import { getPetAssetUrl } from '@/lib/pets/getPetAssetUrl'
import type { Pet } from '@/types/pets/pet'

type PetDetailPanelProps = {
  pet: Pet | null
}

export function PetDetailPanel({ pet }: PetDetailPanelProps) {
  if (!pet) {
    return (
      <p className="text-sm text-stone-500">
        Click a pet in the list or an active slot to see what they can do.
      </p>
    )
  }

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <img
        src={getPetAssetUrl(pet)}
        alt=""
        className="max-h-44 w-full max-w-xs object-contain"
      />
      <h2 className="font-serif text-xl text-amber-50 md:text-2xl">{pet.name}</h2>
      <p className="text-xs font-medium tracking-wide text-amber-700/90 uppercase">
        {getPetAbilityLabel(pet.ability)}
      </p>
      <p className="w-full rounded-sm border border-stone-700/80 bg-stone-950/60 px-4 py-3 text-sm leading-relaxed text-stone-300">
        {pet.description}
      </p>
    </div>
  )
}
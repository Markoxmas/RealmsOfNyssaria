import { PetAbilityRows } from '@/components/pets/PetAbilityRows'
import { getPetAssetUrl } from '@/lib/pets/getPetAssetUrl'
import type { Pet } from '@/types/pets/pet'
import type { ActivePetCollectTask } from '@/types/pets/activePetCollectTask'
import type { PetLoadout } from '@/types/pets/petLoadout'

type PetDetailPanelProps = {
  pet: Pet | null
  loadout: PetLoadout
  activeBuffAbilityKeys: string[]
  activeCollectTask: ActivePetCollectTask | undefined
  nowMs: number
}

export function PetDetailPanel({
  pet,
  loadout,
  activeBuffAbilityKeys,
  activeCollectTask,
  nowMs,
}: PetDetailPanelProps) {
  if (!pet) {
    return (
      <p className="text-sm text-stone-500">
        Click a pet in the list or an active slot to see what they can do.
      </p>
    )
  }

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <img
        src={getPetAssetUrl(pet)}
        alt=""
        className="max-h-36 w-full max-w-xs object-contain"
      />
      <div className="w-full text-center">
        <h2 className="font-serif text-xl text-amber-50 md:text-2xl">{pet.name}</h2>
        <p className="mt-1 text-sm leading-relaxed text-stone-400">{pet.description}</p>
      </div>
      <PetAbilityRows
        pet={pet}
        loadout={loadout}
        activeBuffAbilityKeys={activeBuffAbilityKeys}
        activeCollectTask={activeCollectTask}
        nowMs={nowMs}
      />
    </div>
  )
}
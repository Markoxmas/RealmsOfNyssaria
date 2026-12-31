import { useEffect, useState } from 'react'
import { useAppSelector } from '@/app/hooks'
import { PetDetailPanel } from '@/components/pets/PetDetailPanel'
import { PetList } from '@/components/pets/PetList'
import { PetLoadoutBar } from '@/components/pets/PetLoadoutBar'
import { defaultPetsById } from '@/config/default/loaders/pets'
import {
  selectActiveCollectTasksByPetId,
  selectActivePetBuffAbilityKeys,
  selectOwnedPets,
  selectPetLoadout,
} from '@/features/pets/petsSlice'

export function PetsTabPanel() {
  const ownedPets = useAppSelector(selectOwnedPets)
  const loadout = useAppSelector(selectPetLoadout)
  const activeBuffAbilityKeys = useAppSelector(selectActivePetBuffAbilityKeys)
  const activeCollectTasks = useAppSelector(selectActiveCollectTasksByPetId)
  const [selectedPetId, setSelectedPetId] = useState<string | null>(null)
  const [selectedSlotIndex, setSelectedSlotIndex] = useState<number | null>(null)
  const [nowMs, setNowMs] = useState(() => Date.now())

  useEffect(() => {
    let frameId = 0

    function tick() {
      setNowMs(Date.now())
      frameId = window.requestAnimationFrame(tick)
    }

    frameId = window.requestAnimationFrame(tick)
    return () => {
      window.cancelAnimationFrame(frameId)
    }
  }, [])

  useEffect(() => {
    if (selectedSlotIndex === null) {
      return
    }
    if (loadout[selectedSlotIndex] === null) {
      setSelectedSlotIndex(null)
    }
  }, [loadout, selectedSlotIndex])

  function handleSelectSlotIndex(slotIndex: number | null) {
    setSelectedSlotIndex(slotIndex)
    if (slotIndex === null) {
      return
    }
    const petId = loadout[slotIndex]
    if (petId !== null) {
      setSelectedPetId(petId)
    }
  }

  function handleSelectPetId(petId: string) {
    setSelectedPetId(petId)
    setSelectedSlotIndex(null)
  }

  const selectedPet = selectedPetId ? (defaultPetsById[selectedPetId] ?? null) : null

  return (
    <div className="flex min-h-96 flex-col gap-4 md:flex-row md:gap-6">
      <aside className="flex w-full shrink-0 flex-col md:w-52">
        <h2 className="mb-2 text-xs font-medium tracking-wide text-stone-500 uppercase">
          Your pets
        </h2>
        <p className="mb-2 text-xs text-stone-500">Click to preview, or drag into an active slot.</p>
        <div className="max-h-96 overflow-y-auto rounded-sm border border-stone-800/80 bg-stone-950/30 p-2">
          <PetList
            pets={ownedPets}
            loadout={loadout}
            selectedPetId={selectedPetId}
            onSelectPetId={handleSelectPetId}
          />
        </div>
      </aside>

      <div className="flex min-h-80 flex-1 flex-col gap-4">
        <PetLoadoutBar
          selectedSlotIndex={selectedSlotIndex}
          onSelectSlotIndex={handleSelectSlotIndex}
        />
        <div className="flex flex-1 items-start justify-center rounded-sm border border-stone-800/80 bg-stone-950/20 p-6">
          <PetDetailPanel
            pet={selectedPet}
            loadout={loadout}
            activeBuffAbilityKeys={activeBuffAbilityKeys}
            activeCollectTask={
              selectedPet ? activeCollectTasks[selectedPet.id] : undefined
            }
            nowMs={nowMs}
          />
        </div>
      </div>
    </div>
  )
}
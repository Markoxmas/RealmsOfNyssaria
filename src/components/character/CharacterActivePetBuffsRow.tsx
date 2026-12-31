import { PetBuffIcon } from '@/components/pets/PetBuffIcon'
import { defaultPetsById } from '@/config/default/loaders/pets'
import { resolveActivePetBuffAbilities } from '@/lib/pets/resolveActivePetBuffAbilities'

type CharacterActivePetBuffsRowProps = {
  activeBuffAbilityKeys: string[]
}

export function CharacterActivePetBuffsRow({
  activeBuffAbilityKeys,
}: CharacterActivePetBuffsRowProps) {
  const buffs = resolveActivePetBuffAbilities(activeBuffAbilityKeys, defaultPetsById)

  if (buffs.length === 0) {
    return null
  }

  return (
    <div
      className="flex flex-wrap gap-1.5"
      aria-label="Active companion buffs"
    >
      {buffs.map((entry) => (
        <PetBuffIcon key={entry.key} ability={entry.ability} petName={entry.petName} />
      ))}
    </div>
  )
}
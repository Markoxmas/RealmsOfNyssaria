import { PetBuffHoverTooltip } from '@/components/pets/PetBuffHoverTooltip'
import { getPetBuffAbilityIconUrl } from '@/lib/pets/getPetBuffAbilityIconUrl'
import type { PetBuffAbility } from '@/types/pets/petBuffAbility'

type PetBuffIconProps = {
  ability: PetBuffAbility
  petName?: string
}

export function PetBuffIcon({ ability, petName }: PetBuffIconProps) {
  const icon = (
    <div
      className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-sm border border-amber-700/50 bg-stone-950/80"
      aria-label={ability.name}
    >
      <img
        src={getPetBuffAbilityIconUrl(ability.icon)}
        alt=""
        className="size-7 object-contain"
        draggable={false}
      />
    </div>
  )

  return (
    <PetBuffHoverTooltip ability={ability} petName={petName} className="shrink-0">
      {icon}
    </PetBuffHoverTooltip>
  )
}
import { useAppDispatch } from '@/app/hooks'
import { petBuffAbilityToggled, petCollectAbilityToggled } from '@/features/pets/petsSlice'
import { formatPetBuffAbilityStatLines } from '@/lib/pets/formatPetBuffAbilityStatLines'
import { formatPetCollectAbilityLines } from '@/lib/pets/formatPetCollectAbilityLines'
import { formatPetCollectCountdown } from '@/lib/pets/formatPetCollectCountdown'
import { formatPetCollectElapsed } from '@/lib/pets/formatPetCollectElapsed'
import { getPetCollectMsUntilNextRoll } from '@/lib/pets/getPetCollectMsUntilNextRoll'
import { formatActivePetBuffAbilityKey } from '@/types/pets/activePetBuffAbilityKey'
import type { ActivePetCollectTask } from '@/types/pets/activePetCollectTask'
import type { Pet } from '@/types/pets/pet'
import type { PetLoadout } from '@/types/pets/petLoadout'

type PetAbilityRowsProps = {
  pet: Pet
  loadout: PetLoadout
  activeBuffAbilityKeys: string[]
  activeCollectTask: ActivePetCollectTask | undefined
  nowMs: number
}

export function PetAbilityRows({
  pet,
  loadout,
  activeBuffAbilityKeys,
  activeCollectTask,
  nowMs,
}: PetAbilityRowsProps) {
  const dispatch = useAppDispatch()
  const petInLoadout = loadout.includes(pet.id)

  return (
    <ul className="flex w-full flex-col gap-3 text-left">
      {pet.abilities.map((ability) => {
        if (ability.type === 'buff') {
          const key = formatActivePetBuffAbilityKey(pet.id, ability.id)
          const active = activeBuffAbilityKeys.includes(key)
          const statLines = formatPetBuffAbilityStatLines(ability)

          return (
            <li
              key={ability.id}
              className="rounded-sm border border-stone-700/80 bg-stone-950/50 px-3 py-3"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-sm font-medium text-amber-50">{ability.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-400">{ability.description}</p>
                  {statLines.length > 0 ? (
                    <ul className="mt-2 space-y-0.5 text-xs text-emerald-300/90">
                      {statLines.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  ) : null}
                  {!petInLoadout ? (
                    <p className="mt-2 text-xs text-stone-500">
                      Place this pet in an active slot to activate.
                    </p>
                  ) : null}
                </div>
                <button
                  type="button"
                  disabled={!petInLoadout}
                  onClick={() =>
                    dispatch(petBuffAbilityToggled({ petId: pet.id, abilityId: ability.id }))
                  }
                  className={[
                    'shrink-0 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40',
                    active
                      ? 'border border-stone-600 bg-stone-800 text-stone-200 hover:bg-stone-700'
                      : 'border border-amber-700/70 bg-amber-900/40 text-amber-50 hover:bg-amber-900/60',
                  ].join(' ')}
                >
                  {active ? 'Deactivate' : 'Activate'}
                </button>
              </div>
            </li>
          )
        }

        const collectLines = formatPetCollectAbilityLines(ability)
        const isActive =
          activeCollectTask?.petId === pet.id && activeCollectTask.abilityId === ability.id
        const nextIn =
          isActive && activeCollectTask
            ? getPetCollectMsUntilNextRoll({ task: activeCollectTask, ability, nowMs })
            : null
        const elapsed =
          isActive && activeCollectTask ? nowMs - activeCollectTask.taskStartedAtMs : null

        return (
          <li
            key={ability.id}
            className="rounded-sm border border-stone-700/80 bg-stone-950/50 px-3 py-3"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="text-sm font-medium text-amber-50">{ability.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-stone-400">{ability.description}</p>
                <ul className="mt-2 space-y-0.5 text-xs text-emerald-300/90">
                  {collectLines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                {isActive && elapsed !== null && nextIn !== null ? (
                  <p className="mt-2 text-xs text-stone-300">
                    Gathering for {formatPetCollectElapsed(elapsed)} · Next item in{' '}
                    {formatPetCollectCountdown(nextIn)}
                  </p>
                ) : null}
                {!petInLoadout ? (
                  <p className="mt-2 text-xs text-stone-500">
                    Place this pet in an active slot to start gathering.
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                disabled={!petInLoadout}
                onClick={() =>
                  dispatch(
                    petCollectAbilityToggled({
                      petId: pet.id,
                      abilityId: ability.id,
                      nowMs: Date.now(),
                    }),
                  )
                }
                className={[
                  'shrink-0 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40',
                  isActive
                    ? 'border border-stone-600 bg-stone-800 text-stone-200 hover:bg-stone-700'
                    : 'border border-amber-700/70 bg-amber-900/40 text-amber-50 hover:bg-amber-900/60',
                ].join(' ')}
              >
                {isActive ? 'Deactivate' : 'Activate'}
              </button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { claimPetCollectRewards } from '@/features/pets/claimPetCollectRewards'
import {
  selectActiveCollectTasksByPetId,
  selectActivePetBuffAbilityKeys,
  selectHasPendingCollectLoot,
  selectPetLoadout,
  selectPendingCollectLoot,
} from '@/features/pets/petsSlice'
import { defaultPetsById } from '@/config/default/loaders/pets'
import { findPetBuffAbility } from '@/lib/pets/findPetBuffAbility'
import { findPetCollectAbility } from '@/lib/pets/findPetCollectAbility'
import { formatPetCollectCountdown } from '@/lib/pets/formatPetCollectCountdown'
import { formatPetCollectElapsed } from '@/lib/pets/formatPetCollectElapsed'
import { getPetCollectMsUntilNextRoll } from '@/lib/pets/getPetCollectMsUntilNextRoll'
import { parseActivePetBuffAbilityKey } from '@/types/pets/activePetBuffAbilityKey'
import { useState } from 'react'
import { PetBuffIcon } from '@/components/pets/PetBuffIcon'
import { PetCollectClaimModal } from '@/components/pets/PetCollectClaimModal'
import type { PetBuffAbility } from '@/types/pets/petBuffAbility'

type PetCompanionActivityBarProps = {
  nowMs: number
}

export function PetCompanionActivityBar({ nowMs }: PetCompanionActivityBarProps) {
  const dispatch = useAppDispatch()
  const loadout = useAppSelector(selectPetLoadout)
  const activeBuffKeys = useAppSelector(selectActivePetBuffAbilityKeys)
  const activeCollectTasks = useAppSelector(selectActiveCollectTasksByPetId)
  const hasPendingLoot = useAppSelector(selectHasPendingCollectLoot)
  const pendingLoot = useAppSelector(selectPendingCollectLoot)
  const [claimModalLoot, setClaimModalLoot] = useState<Record<string, number> | null>(null)

  type ActivityRow = {
    key: string
    label: string
    detail: string
    buffAbility?: PetBuffAbility
    buffPetName?: string
  }

  const activityRows: ActivityRow[] = []

  for (const petId of loadout) {
    if (petId === null) {
      continue
    }

    const pet = defaultPetsById[petId]
    if (!pet) {
      continue
    }

    const collectTask = activeCollectTasks[petId]
    if (collectTask) {
      const ability = findPetCollectAbility(pet, collectTask.abilityId)
      if (ability) {
        const nextIn = getPetCollectMsUntilNextRoll({ task: collectTask, ability, nowMs })
        const elapsed = nowMs - collectTask.taskStartedAtMs
        activityRows.push({
          key: `collect-${petId}`,
          label: `${pet.name} — ${ability.name}`,
          detail: `Gathering ${formatPetCollectElapsed(elapsed)} · Next in ${formatPetCollectCountdown(nextIn)}`,
        })
        continue
      }
    }

    const petBuffs = activeBuffKeys
      .map((key) => parseActivePetBuffAbilityKey(key))
      .filter((parsed) => parsed?.petId === petId)

    for (const parsed of petBuffs) {
      if (!parsed) {
        continue
      }
      const ability = findPetBuffAbility(pet, parsed.abilityId)
      if (!ability) {
        continue
      }
      activityRows.push({
        key: `buff-${petId}-${parsed.abilityId}`,
        label: `${pet.name} — ${ability.name}`,
        detail: 'Buff active',
        buffAbility: ability,
        buffPetName: pet.name,
      })
    }
  }

  if (activityRows.length === 0 && !hasPendingLoot) {
    return null
  }

  function handleClaim() {
    const claimed = dispatch(claimPetCollectRewards(nowMs))
    if (Object.keys(claimed).length > 0) {
      setClaimModalLoot(claimed)
    }
  }

  const pendingCount = Object.values(pendingLoot).reduce((sum, amount) => sum + amount, 0)

  return (
    <>
      <div className="rounded-sm border border-stone-700/80 bg-stone-950/55 px-4 py-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <h2 className="text-xs font-medium tracking-wide text-stone-500 uppercase">
              Active companions
            </h2>
            {activityRows.length > 0 ? (
              <ul className="mt-2 space-y-1.5 text-sm">
                {activityRows.map((row) => (
                  <li key={row.key} className="flex items-center gap-2 text-stone-200">
                    {row.buffAbility ? (
                      <PetBuffIcon ability={row.buffAbility} petName={row.buffPetName} />
                    ) : null}
                    <span>
                      <span className="text-amber-100/95">{row.label}</span>
                      <span className="text-stone-400"> — {row.detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-stone-500">No buffs or gather tasks running.</p>
            )}
          </div>

          {hasPendingLoot ? (
            <button
              type="button"
              onClick={handleClaim}
              className="shrink-0 rounded-sm border border-emerald-700/70 bg-emerald-950/50 px-4 py-2 text-sm font-medium text-emerald-100 hover:bg-emerald-900/40"
            >
              Claim ({pendingCount})
            </button>
          ) : null}
        </div>
      </div>

      {claimModalLoot ? (
        <PetCollectClaimModal claimedLoot={claimModalLoot} onClose={() => setClaimModalLoot(null)} />
      ) : null}
    </>
  )
}
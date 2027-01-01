import { useAppSelector } from '@/app/hooks'
import { ReputationCard } from '@/components/reputation/ReputationCard'
import { ReputationStandingLegend } from '@/components/reputation/ReputationStandingLegend'
import { defaultReputationsConfig } from '@/config/default/loaders/reputations'
import { selectReputationState } from '@/features/reputation/reputationSlice'

export function ReputationTabPanel() {
  const { pointsByReputationId } = useAppSelector(selectReputationState)

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      <ReputationStandingLegend />

      <p className="text-sm text-stone-400">
        Standing with factions and groups across Nyssaria. Quests, hunts, gathering, crafting, and
        trades raise or lower these totals. Sample content: monkey kills shift standing with pirates
        and the canopy; palm logs help strand merchants; smithing sand bars helps the deep mines;
        Pirate Trouble rewards the crown.
      </p>

      <ul className="flex flex-col gap-3">
        {defaultReputationsConfig.reputations.map((reputation) => (
          <li key={reputation.id}>
            <ReputationCard
              reputation={reputation}
              points={pointsByReputationId[reputation.id] ?? 0}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
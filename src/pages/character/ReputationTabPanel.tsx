import { useAppSelector } from '@/app/hooks'
import { ReputationCard } from '@/components/reputation/ReputationCard'
import { defaultReputationsConfig } from '@/config/default/loaders/reputations'
import { selectReputationState } from '@/features/reputation/reputationSlice'

export function ReputationTabPanel() {
  const { pointsByReputationId } = useAppSelector(selectReputationState)

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      <p className="text-sm text-stone-400">
        Standing with factions and groups across Nyssaria. Quests, hunts, and trades will raise or
        lower these totals later. Grants and penalties are not wired yet; totals start at zero (Neutral
        for standard thresholds).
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
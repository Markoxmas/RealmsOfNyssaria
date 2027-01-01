import { reputationLevelLegendStyles } from '@/lib/reputation/reputationLevelLegendStyles'
import { reputationLevelLabels } from '@/types/reputation/reputationLevelLabels'

export function ReputationStandingLegend() {
  return (
    <section
      aria-label="Reputation standing tiers"
      className="rounded-sm border border-stone-700/70 bg-stone-950/40 px-4 py-3"
    >
      <p className="mb-3 text-xs font-medium uppercase tracking-wide text-stone-500">
        Standing tiers
      </p>

      <div className="grid grid-cols-8 gap-x-0.5">
        {reputationLevelLabels.map((label, index) => {
          const isFirst = index === 0
          const isLast = index === reputationLevelLabels.length - 1
          const segmentClass = reputationLevelLegendStyles[index]?.barClassName ?? 'bg-stone-600'

          return (
            <div key={label} className="flex min-w-0 flex-col items-stretch gap-1.5">
              <span
                className="truncate text-center text-[10px] leading-tight text-stone-400 sm:text-xs"
                title={label}
              >
                {label}
              </span>
              <div
                className={`h-2.5 w-full ${segmentClass} ${
                  isFirst ? 'rounded-l-sm' : ''
                } ${isLast ? 'rounded-r-sm' : ''}`}
                aria-hidden
              />
            </div>
          )
        })}
      </div>

      <p className="mt-2 text-[11px] text-stone-500 sm:text-xs">
        Points move you along this scale; each faction uses the same tier names.
      </p>
    </section>
  )
}
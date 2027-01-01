import { reputationLevelCount } from '@/types/reputation/reputationLevelLabels'

export type ReputationLevelLegendStyle = {
  /** Solid segment on the tier legend bar. */
  barClassName: string
  /** Tinted faction card background matching this tier. */
  cardClassName: string
  borderClassName: string
}

export const reputationLevelLegendStyles: readonly ReputationLevelLegendStyle[] = [
  {
    barClassName: 'bg-red-950',
    cardClassName: 'bg-red-950/60',
    borderClassName: 'border-red-900/70',
  },
  {
    barClassName: 'bg-red-800',
    cardClassName: 'bg-red-800/55',
    borderClassName: 'border-red-700/70',
  },
  {
    barClassName: 'bg-orange-800',
    cardClassName: 'bg-orange-800/50',
    borderClassName: 'border-orange-700/70',
  },
  {
    barClassName: 'bg-stone-500',
    cardClassName: 'bg-stone-500/45',
    borderClassName: 'border-stone-400/60',
  },
  {
    barClassName: 'bg-teal-700',
    cardClassName: 'bg-teal-700/50',
    borderClassName: 'border-teal-600/70',
  },
  {
    barClassName: 'bg-sky-700',
    cardClassName: 'bg-sky-700/50',
    borderClassName: 'border-sky-600/70',
  },
  {
    barClassName: 'bg-emerald-700',
    cardClassName: 'bg-emerald-700/50',
    borderClassName: 'border-emerald-600/70',
  },
  {
    barClassName: 'bg-emerald-500',
    cardClassName: 'bg-emerald-500/45',
    borderClassName: 'border-emerald-400/70',
  },
]

if (reputationLevelLegendStyles.length !== reputationLevelCount) {
  throw new Error('reputationLevelLegendStyles must have one entry per standing tier.')
}

export function getReputationLevelLegendStyle(levelIndex: number): ReputationLevelLegendStyle {
  return (
    reputationLevelLegendStyles[levelIndex] ?? {
      barClassName: 'bg-stone-600',
      cardClassName: 'bg-stone-950/40',
      borderClassName: 'border-stone-700/70',
    }
  )
}
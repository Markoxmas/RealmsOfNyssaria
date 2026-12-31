import { formatDurationMs } from '@/lib/professions/formatDurationMs'

type BattleDeathStatusBannerProps = {
  remainingMs: number
}

export function BattleDeathStatusBanner({ remainingMs }: BattleDeathStatusBannerProps) {
  return (
    <div
      className="rounded-sm border border-red-900/60 bg-red-950/50 px-4 py-3 text-center"
      role="status"
    >
      <p className="font-serif text-lg text-red-100">You died</p>
      <p className="mt-1 text-sm text-red-200/90">
        Resurrecting in {formatDurationMs(Math.max(0, remainingMs))}
      </p>
    </div>
  )
}
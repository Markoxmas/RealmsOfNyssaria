import type { Mount } from '@/types/mounts/mount'

type MountListProps = {
  mounts: Mount[]
  selectedMountId: string | null
  onSelectMountId: (mountId: string) => void
}

export function MountList({ mounts, selectedMountId, onSelectMountId }: MountListProps) {
  if (mounts.length === 0) {
    return <p className="text-sm text-stone-500">No mounts unlocked yet.</p>
  }

  return (
    <ul className="flex flex-col gap-1" aria-label="Owned mounts">
      {mounts.map((mount) => {
        const selected = mount.id === selectedMountId

        return (
          <li key={mount.id}>
            <button
              type="button"
              onClick={() => onSelectMountId(mount.id)}
              aria-current={selected ? 'true' : undefined}
              className={[
                'w-full rounded-sm border px-3 py-2 text-left text-sm transition-colors',
                selected
                  ? 'border-amber-600/80 bg-amber-950/50 text-amber-50'
                  : 'border-stone-700/70 bg-stone-950/40 text-stone-300 hover:bg-stone-900/50',
              ].join(' ')}
            >
              {mount.name}
            </button>
          </li>
        )
      })}
    </ul>
  )
}
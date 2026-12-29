import { useEffect, useState } from 'react'
import { useAppSelector } from '@/app/hooks'
import { MountDetailPanel } from '@/components/mounts/MountDetailPanel'
import { MountList } from '@/components/mounts/MountList'
import { selectOwnedMounts } from '@/features/mounts/mountsSlice'

export function MountsPage() {
  const ownedMounts = useAppSelector(selectOwnedMounts)
  const [selectedMountId, setSelectedMountId] = useState<string | null>(null)

  useEffect(() => {
    if (selectedMountId && ownedMounts.some((mount) => mount.id === selectedMountId)) {
      return
    }

    setSelectedMountId(ownedMounts[0]?.id ?? null)
  }, [ownedMounts, selectedMountId])

  const selectedMount =
    ownedMounts.find((mount) => mount.id === selectedMountId) ?? ownedMounts[0] ?? null

  return (
    <section className="mx-auto flex w-full max-w-4xl flex-col gap-5">
      <div>
        <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">Mounts</h1>
        <p className="mt-1 text-sm text-stone-400">
          Mounts change how fast you cross different terrain on the world map.
        </p>
      </div>

      <div className="flex min-h-80 flex-col gap-4 md:flex-row md:gap-6">
        <aside className="flex w-full shrink-0 flex-col md:w-52">
          <h2 className="mb-2 text-xs font-medium tracking-wide text-stone-500 uppercase">
            Your mounts
          </h2>
          <div className="max-h-96 overflow-y-auto rounded-sm border border-stone-800/80 bg-stone-950/30 p-2">
            <MountList
              mounts={ownedMounts}
              selectedMountId={selectedMount?.id ?? null}
              onSelectMountId={setSelectedMountId}
            />
          </div>
        </aside>

        <div className="flex flex-1 items-start justify-center rounded-sm border border-stone-800/80 bg-stone-950/20 p-6">
          <MountDetailPanel mount={selectedMount} />
        </div>
      </div>
    </section>
  )
}
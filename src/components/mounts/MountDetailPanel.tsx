import { getMountAssetUrl } from '@/lib/mounts/getMountAssetUrl'
import { getMountTerrainBonusDescription } from '@/lib/mounts/getMountTerrainBonusDescription'
import type { Mount } from '@/types/mounts/mount'

type MountDetailPanelProps = {
  mount: Mount | null
}

export function MountDetailPanel({ mount }: MountDetailPanelProps) {
  if (!mount) {
    return <p className="text-sm text-stone-500">Select a mount from the list.</p>
  }

  const bonusDescription = getMountTerrainBonusDescription(mount)

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <img
        src={getMountAssetUrl(mount)}
        alt=""
        className="max-h-56 w-full max-w-xs object-contain"
      />
      <h2 className="font-serif text-xl text-amber-50 md:text-2xl">{mount.name}</h2>
      <p className="w-full max-w-sm rounded-sm border border-stone-700/80 bg-stone-950/60 px-4 py-3 text-sm leading-relaxed text-stone-300">
        {bonusDescription}
      </p>
    </div>
  )
}
import { MountHoverTooltip } from '@/components/mounts/MountHoverTooltip'
import { equipmentSlotLabel } from '@/lib/character/equipmentSlotLabel'
import { equipmentMountSlotId } from '@/lib/character/equipmentSlotIds'
import { getMountAssetUrl } from '@/lib/mounts/getMountAssetUrl'
import type { Mount } from '@/types/mounts/mount'

type CharacterMountSlotProps = {
  mount: Mount | undefined
}

export function CharacterMountSlot({ mount }: CharacterMountSlotProps) {
  const label = equipmentSlotLabel(equipmentMountSlotId)

  return (
    <div className="flex w-16 flex-col items-center gap-1">
      <MountHoverTooltip mount={mount} className="w-full">
        <div
          className={`relative flex aspect-square w-full items-center justify-center rounded-sm border border-dashed bg-stone-950/40 p-1 ${
            mount ? 'border-amber-700/70' : 'border-stone-700/70'
          }`}
          aria-label={mount ? `${label}, ${mount.name}` : `${label}, empty`}
        >
          {mount ? (
            <img
              src={getMountAssetUrl(mount)}
              alt=""
              className="size-full object-contain"
              draggable={false}
            />
          ) : (
            <span className="text-xs text-stone-600">—</span>
          )}
        </div>
      </MountHoverTooltip>
      <span className="text-center text-[10px] leading-tight text-stone-400">{label}</span>
    </div>
  )
}

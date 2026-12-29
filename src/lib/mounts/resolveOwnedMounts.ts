import { defaultMountsById } from '@/config/default/loaders/mounts'
import type { Mount } from '@/types/mounts/mount'

export function resolveOwnedMounts(ownedMountIds: string[]): Mount[] {
  return ownedMountIds
    .map((mountId) => defaultMountsById[mountId])
    .filter((mount): mount is Mount => mount !== undefined)
}

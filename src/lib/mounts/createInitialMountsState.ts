import { defaultMountsConfig } from '@/config/default/loaders/mounts'
import type { MountsState } from '@/types/mounts/mountsState'

/** Dev default: every configured mount is owned until unlock flows ship. */
export function createInitialMountsState(): MountsState {
  return {
    ownedMountIds: defaultMountsConfig.mounts.map((mount) => mount.id),
  }
}
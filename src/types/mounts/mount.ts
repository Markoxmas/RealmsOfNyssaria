import type { MountType } from '@/types/mounts/mountType'

export type Mount = {
  id: string
  name: string
  /** Basename for `public/assets/mounts/<icon>.png`. */
  icon: string
  type: MountType
  /**
   * Additive travel speed bonus in percent where this mount applies.
   * 100 → double speed (half travel time); 200 → triple speed (one-third time).
   */
  speedIncreasePercent: number
}
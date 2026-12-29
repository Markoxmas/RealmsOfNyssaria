import { mountAppliesToTerrain } from '@/lib/mounts/mountAppliesToTerrain'
import type { MapTerrainType } from '@/types/map/mapTerrainType'
import type { Mount } from '@/types/mounts/mount'

/** Owned mount used on this terrain: highest applicable speed bonus, specialist wins ties. */
export function getActiveMountForTerrain(
  terrainType: MapTerrainType,
  ownedMounts: Mount[],
): Mount | undefined {
  let best: Mount | undefined

  for (const mount of ownedMounts) {
    if (!mountAppliesToTerrain(mount, terrainType)) {
      continue
    }

    if (!best) {
      best = mount
      continue
    }

    if (mount.speedIncreasePercent > best.speedIncreasePercent) {
      best = mount
      continue
    }

    if (
      mount.speedIncreasePercent === best.speedIncreasePercent &&
      best.type === 'general' &&
      mount.type !== 'general'
    ) {
      best = mount
    }
  }

  return best
}

import type { Mount } from '@/types/mounts/mount'

const specialistTerrainLabels: Record<Exclude<Mount['type'], 'general'>, string> = {
  grass: 'grass',
  desert: 'desert',
  swamp: 'swamp',
  sea: 'sea',
  mountain: 'mountain',
}

/** Player-facing speed bonus copy for the Mounts detail panel. */
export function getMountTerrainBonusDescription(mount: Mount): string {
  if (mount.type === 'general') {
    return `Increases travel speed by ${mount.speedIncreasePercent}%.`
  }

  const terrain = specialistTerrainLabels[mount.type]
  const speedLine = `Increases travel speed on ${terrain} by ${mount.speedIncreasePercent}%.`

  if (mount.type === 'sea') {
    return `Allows you to travel across sea terrain. ${speedLine}`
  }

  if (mount.type === 'mountain') {
    return `Allows you to fly over mountain terrain. ${speedLine}`
  }

  return speedLine
}
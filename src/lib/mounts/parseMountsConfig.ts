import { parse } from 'yaml'
import { isMountType } from '@/lib/mounts/isMountType'
import type { Mount } from '@/types/mounts/mount'
import type { MountsConfig } from '@/types/mounts/mountsConfig'

type RawMountsConfig = {
  mounts?: unknown
}

function isMount(value: unknown): value is Mount {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const mount = value as Record<string, unknown>

  return (
    typeof mount.id === 'string' &&
    mount.id.length > 0 &&
    typeof mount.name === 'string' &&
    mount.name.length > 0 &&
    typeof mount.icon === 'string' &&
    mount.icon.length > 0 &&
    isMountType(mount.type) &&
    typeof mount.speedIncreasePercent === 'number' &&
    Number.isFinite(mount.speedIncreasePercent) &&
    mount.speedIncreasePercent >= 0
  )
}

export function parseMountsConfig(yamlText: string): MountsConfig {
  const raw = parse(yamlText) as RawMountsConfig

  if (!Array.isArray(raw.mounts) || !raw.mounts.every(isMount)) {
    throw new Error('Mounts config "mounts" must be an array of mounts.')
  }

  const ids = raw.mounts.map((mount) => mount.id)
  if (new Set(ids).size !== ids.length) {
    throw new Error('Mounts config mount ids must be unique.')
  }

  return {
    mounts: raw.mounts,
  }
}
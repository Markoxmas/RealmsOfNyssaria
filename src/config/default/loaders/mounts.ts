import mountsYaml from '../yaml/mounts.yaml?raw'
import { parseMountsConfig } from '@/lib/mounts/parseMountsConfig'
import type { Mount } from '@/types/mounts/mount'

export const defaultMountsConfig = parseMountsConfig(mountsYaml)

export const defaultMountsById: Record<string, Mount> = Object.fromEntries(
  defaultMountsConfig.mounts.map((mount) => [mount.id, mount]),
)
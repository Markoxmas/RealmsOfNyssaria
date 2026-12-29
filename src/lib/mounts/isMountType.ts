import { mountTypeIds, type MountType } from '@/types/mounts/mountType'

export function isMountType(value: unknown): value is MountType {
  return typeof value === 'string' && mountTypeIds.includes(value as MountType)
}
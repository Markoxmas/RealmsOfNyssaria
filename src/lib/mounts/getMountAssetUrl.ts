import type { Mount } from '@/types/mounts/mount'

export function getMountAssetUrl(mount: Pick<Mount, 'icon'>): string {
  if (mount.icon.endsWith('.jpeg') || mount.icon.endsWith('.jpg') || mount.icon.endsWith('.png')) {
    return `/assets/mounts/${mount.icon}`
  }

  return `/assets/mounts/${mount.icon}.jpeg`
}
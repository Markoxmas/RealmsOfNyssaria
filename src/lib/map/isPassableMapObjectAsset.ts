import { passableMapObjectAssets } from '@/lib/map/passableMapObjectAssets'

export function isPassableMapObjectAsset(asset: string | undefined): boolean {
  if (!asset) {
    return false
  }

  return (passableMapObjectAssets as readonly string[]).includes(asset)
}

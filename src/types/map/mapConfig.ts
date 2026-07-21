import type { MapPart } from './mapPart'

export type MapConfig = {
  size: number
  tileGridSize: number
  backgroundAsset: string
  parts: MapPart[]
}

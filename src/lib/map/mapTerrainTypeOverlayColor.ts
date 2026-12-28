import type { MapTerrainType } from '@/types/map/mapTerrainType'

/** Cell overlays: saturated hues, ~50% alpha so types read on brown terrain art (map builder + map view). */
export const mapTerrainTypeOverlayColor: Record<MapTerrainType, string> = {
  road: 'rgba(220, 210, 195, 0.52)',
  grass: 'rgba(55, 210, 95, 0.5)',
  desert: 'rgba(255, 145, 35, 0.55)',
  swamp: 'rgba(0, 195, 160, 0.52)',
  sea: 'rgba(35, 125, 255, 0.55)',
  mountain: 'rgba(155, 95, 235, 0.52)',
  object: 'rgba(255, 70, 90, 0.55)',
}
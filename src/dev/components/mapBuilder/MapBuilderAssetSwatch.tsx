import type { DragEvent } from 'react'
import { MAP_BUILDER_ASSET_MIME } from '@/dev/lib/mapBuilder/mapBuilderDragMime'
import { getMapAssetUrl } from '@/lib/map/getMapAssetUrl'

type MapBuilderAssetSwatchProps = {
  asset: string
}

export function MapBuilderAssetSwatch({ asset }: MapBuilderAssetSwatchProps) {
  function handleDragStart(event: DragEvent<HTMLButtonElement>) {
    event.dataTransfer.setData(MAP_BUILDER_ASSET_MIME, asset)
    event.dataTransfer.setData('text/plain', asset)
    event.dataTransfer.effectAllowed = 'copy'
  }

  return (
    <button
      type="button"
      draggable
      onDragStart={handleDragStart}
      title={asset}
      className="flex flex-col items-center gap-1 rounded border border-stone-300 bg-white p-1.5 text-left shadow-sm transition hover:border-amber-600 hover:shadow"
    >
      <img
        src={getMapAssetUrl(asset)}
        alt=""
        draggable={false}
        className="size-10 object-contain sm:size-12"
      />
      <span className="w-full truncate text-center text-[10px] leading-tight text-stone-600">
        {asset}
      </span>
    </button>
  )
}

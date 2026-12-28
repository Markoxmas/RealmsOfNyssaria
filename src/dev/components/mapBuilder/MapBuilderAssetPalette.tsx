import { MapBuilderAssetSwatch } from '@/dev/components/mapBuilder/MapBuilderAssetSwatch'
import { mapBuilderAssetCategories } from '@/dev/lib/mapBuilder/mapBuilderAssetNames'

export function MapBuilderAssetPalette() {
  return (
    <aside className="flex h-full min-h-0 flex-col gap-2 rounded border border-stone-300 bg-white p-3 text-stone-800 shadow-sm">
      <h2 className="shrink-0 text-sm font-medium text-stone-800">Assets</h2>
      <p className="shrink-0 text-xs text-stone-500">
        Drag an icon onto the map. Drag placed icons to move them.
      </p>
      <div className="scrollbar-hidden min-h-0 flex-1 overflow-y-auto overscroll-contain rounded bg-white">
        <div className="flex flex-col gap-4">
          {mapBuilderAssetCategories.map((category) => (
            <section key={category.id}>
              <h3 className="sticky top-0 z-10 bg-white py-1 text-xs font-semibold uppercase tracking-wide text-stone-600">
                {category.label}
              </h3>
              <div className="mt-1 grid grid-cols-3 gap-2 sm:grid-cols-4 xl:grid-cols-3">
                {category.assets.map((asset) => (
                  <MapBuilderAssetSwatch key={asset} asset={asset} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </aside>
  )
}
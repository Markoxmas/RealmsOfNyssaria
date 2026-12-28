import { inventoryFilterTabLabel } from '@/lib/inventory/inventoryFilterTabLabel'
import { inventoryFilterTabIds } from '@/types/inventory/inventoryFilterTabId'
import type { InventoryFilterTabId } from '@/types/inventory/inventoryFilterTabId'

type InventoryFilterTabBarProps = {
  activeTab: InventoryFilterTabId | null
  onTabChange: (tabId: InventoryFilterTabId | null) => void
}

export function InventoryFilterTabBar({ activeTab, onTabChange }: InventoryFilterTabBarProps) {
  return (
    <div
      role="tablist"
      aria-label="Inventory categories"
      className="flex flex-wrap gap-2 border-b border-stone-700/60 pb-3"
    >
      {inventoryFilterTabIds.map((tabId) => {
        const selected = tabId === activeTab
        return (
          <button
            key={tabId}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onTabChange(selected ? null : tabId)}
            className={`rounded-sm px-3 py-1.5 text-sm transition-colors ${
              selected
                ? 'bg-amber-900/50 font-medium text-amber-50 ring-1 ring-amber-700/60'
                : 'bg-stone-900/40 text-stone-300 hover:bg-stone-800/60 hover:text-amber-50'
            }`}
          >
            {inventoryFilterTabLabel(tabId)}
          </button>
        )
      })}
    </div>
  )
}
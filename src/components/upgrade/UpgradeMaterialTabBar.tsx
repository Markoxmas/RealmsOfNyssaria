import { upgradeMaterialTabIds, type UpgradeMaterialTabId } from '@/types/upgrade/upgradeMaterialTabId'

const upgradeMaterialTabLabels: Record<UpgradeMaterialTabId, string> = {
  gems: 'Gems',
  enchantments: 'Enchantments',
  fuse: 'Fuse',
}

type UpgradeMaterialTabBarProps = {
  activeTab: UpgradeMaterialTabId
  fusionAvailable: boolean
  onTabChange: (tabId: UpgradeMaterialTabId) => void
}

export function UpgradeMaterialTabBar({
  activeTab,
  fusionAvailable,
  onTabChange,
}: UpgradeMaterialTabBarProps) {
  const visibleTabIds = upgradeMaterialTabIds.filter(
    (tabId) => tabId !== 'fuse' || fusionAvailable,
  )

  return (
    <div
      role="tablist"
      aria-label="Upgrade materials"
      className="flex flex-wrap gap-2 border-b border-stone-700/60 pb-3"
    >
      {visibleTabIds.map((tabId) => {
        const selected = tabId === activeTab
        return (
          <button
            key={tabId}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onTabChange(tabId)}
            className={`rounded-sm px-3 py-1.5 text-sm transition-colors ${
              selected
                ? 'bg-amber-900/50 font-medium text-amber-50 ring-1 ring-amber-700/60'
                : 'bg-stone-900/40 text-stone-300 hover:bg-stone-800/60 hover:text-amber-50'
            }`}
          >
            {upgradeMaterialTabLabels[tabId]}
          </button>
        )
      })}
    </div>
  )
}
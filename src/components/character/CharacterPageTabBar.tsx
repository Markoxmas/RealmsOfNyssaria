import { characterPageTabIds } from '@/types/character/characterPageTabId'
import type { CharacterPageTabId } from '@/types/character/characterPageTabId'

type CharacterPageTabBarProps = {
  activeTab: CharacterPageTabId
  onTabChange: (tabId: CharacterPageTabId) => void
}

const tabLabels: Record<CharacterPageTabId, string> = {
  character: 'Character',
  achievements: 'Achievements',
  reputation: 'Reputation',
}

export function CharacterPageTabBar({ activeTab, onTabChange }: CharacterPageTabBarProps) {
  return (
    <div
      role="tablist"
      aria-label="Character sections"
      className="flex flex-wrap gap-2 border-b border-stone-700/60 pb-3"
    >
      {characterPageTabIds.map((tabId) => {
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
            {tabLabels[tabId]}
          </button>
        )
      })}
    </div>
  )
}
import { bookOfKnowledgeTabIds } from '@/types/bookOfKnowledge/bookOfKnowledgeTabId'
import type { BookOfKnowledgeTabId } from '@/types/bookOfKnowledge/bookOfKnowledgeTabId'
import { bookOfKnowledgeTabLabel } from '@/lib/bookOfKnowledge/bookOfKnowledgeTabLabels'

type BookOfKnowledgeTabBarProps = {
  activeTab: BookOfKnowledgeTabId
  onTabChange: (tabId: BookOfKnowledgeTabId) => void
}

export function BookOfKnowledgeTabBar({ activeTab, onTabChange }: BookOfKnowledgeTabBarProps) {
  return (
    <div
      role="tablist"
      aria-label="Book of Knowledge sections"
      className="flex flex-wrap gap-2 border-b border-stone-700/60 pb-3"
    >
      {bookOfKnowledgeTabIds.map((tabId) => {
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
            {bookOfKnowledgeTabLabel(tabId)}
          </button>
        )
      })}
    </div>
  )
}

import { skillsPageTabIds } from '@/types/skills/skillsPageTabId'
import type { SkillsPageTabId } from '@/types/skills/skillsPageTabId'

type SkillsPageTabBarProps = {
  activeTab: SkillsPageTabId
  onTabChange: (tabId: SkillsPageTabId) => void
}

const tabLabels: Record<SkillsPageTabId, string> = {
  'skill-tree': 'Skill tree',
  skills: 'Skills',
}

export function SkillsPageTabBar({ activeTab, onTabChange }: SkillsPageTabBarProps) {
  return (
    <div
      role="tablist"
      aria-label="Skills sections"
      className="flex flex-wrap gap-2 border-b border-stone-700/60 pb-3"
    >
      {skillsPageTabIds.map((tabId) => {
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

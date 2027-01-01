import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CharacterPageTabBar } from '@/components/character/CharacterPageTabBar'
import { parseCharacterPageTab } from '@/lib/character/parseCharacterPageTab'
import { AchievementsTabPanel } from '@/pages/character/AchievementsTabPanel'
import { CharacterTabPanel } from '@/pages/character/CharacterTabPanel'
import { ReputationTabPanel } from '@/pages/character/ReputationTabPanel'
import type { CharacterPageTabId } from '@/types/character/characterPageTabId'

export function CharacterPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeTab = parseCharacterPageTab(searchParams.get('tab'))

  const handleTabChange = useCallback(
    (tabId: CharacterPageTabId) => {
      if (tabId === 'character') {
        setSearchParams({}, { replace: true })
        return
      }

      setSearchParams({ tab: tabId }, { replace: true })
    },
    [setSearchParams],
  )

  return (
    <section className="mx-auto flex h-full w-full max-w-3xl flex-col gap-5">
      <div>
        <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">Character</h1>
        <p className="mt-1 text-sm text-stone-400">
          {activeTab === 'character'
            ? 'Equipment, stats, and active companion buffs.'
            : activeTab === 'achievements'
              ? 'Track lifetime milestones and completion progress.'
              : 'Faction standing and reputation progress.'}
        </p>
      </div>

      <CharacterPageTabBar activeTab={activeTab} onTabChange={handleTabChange} />

      <div role="tabpanel" className="flex min-h-0 flex-1 flex-col">
        {activeTab === 'character' ? <CharacterTabPanel /> : null}
        {activeTab === 'achievements' ? <AchievementsTabPanel /> : null}
        {activeTab === 'reputation' ? <ReputationTabPanel /> : null}
      </div>
    </section>
  )
}
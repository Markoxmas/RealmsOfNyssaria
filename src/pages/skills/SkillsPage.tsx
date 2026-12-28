import { useState } from 'react'
import { useAppSelector } from '@/app/hooks'
import { SkillCatalogGrid } from '@/components/skills/SkillCatalogGrid'
import { ConsumableLoadoutBar } from '@/components/skills/ConsumableLoadoutBar'
import { SkillLoadoutBar } from '@/components/skills/SkillLoadoutBar'
import { SkillsPageTabBar } from '@/components/skills/SkillsPageTabBar'
import { SkillTreePanel } from '@/components/skills/SkillTreePanel'
import { defaultSkillsConfig } from '@/config/default/loaders/skills'
import { selectSkillTreeRanks } from '@/features/skills/skillsSlice'
import { getKnownSkillsByIdFromRanks } from '@/lib/skills/getKnownSkillsByIdFromRanks'
import type { SkillsPageTabId } from '@/types/skills/skillsPageTabId'

export function SkillsPage() {
  const [activeTab, setActiveTab] = useState<SkillsPageTabId>('skill-tree')
  const ranks = useAppSelector(selectSkillTreeRanks)
  const knownSkillsById = getKnownSkillsByIdFromRanks(ranks)
  const knownSkills = defaultSkillsConfig.skills.filter((skill) => knownSkillsById[skill.id])

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <div>
        <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">Skills</h1>
        <p className="mt-1 text-sm text-stone-400">
          Unlock skills in the skill tree, then drag learned skills into your loadout.
        </p>
      </div>

      <SkillsPageTabBar activeTab={activeTab} onTabChange={setActiveTab} />

      <div role="tabpanel">
        {activeTab === 'skill-tree' ? <SkillTreePanel /> : null}
        {activeTab === 'skills' ? (
          <div className="flex flex-col gap-6">
            <SkillLoadoutBar />
            <ConsumableLoadoutBar />
            <SkillCatalogGrid skills={knownSkills} />
          </div>
        ) : null}
      </div>
    </section>
  )
}

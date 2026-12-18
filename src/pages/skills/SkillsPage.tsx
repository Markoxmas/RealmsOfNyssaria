import { SkillCatalogGrid } from '@/components/skills/SkillCatalogGrid'
import { SkillLoadoutBar } from '@/components/skills/SkillLoadoutBar'
import { defaultSkillsConfig } from '@/config/default/loaders/skills'

export function SkillsPage() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <div>
        <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">Skills</h1>
        <p className="mt-1 text-sm text-stone-400">
          Drag skills into your loadout. Slots fill from the left; drag between slots to reorder.
        </p>
      </div>

      <SkillLoadoutBar />
      <SkillCatalogGrid skills={defaultSkillsConfig.skills} />
    </section>
  )
}
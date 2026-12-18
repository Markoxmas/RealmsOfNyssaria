import { SkillIconDragSource } from '@/components/skills/SkillIconDragSource'
import type { Skill } from '@/types/skills/skill'

type SkillCatalogGridProps = {
  skills: Skill[]
}

export function SkillCatalogGrid({ skills }: SkillCatalogGridProps) {
  return (
    <section aria-label="All skills">
      <h2 className="mb-2 text-sm font-medium text-stone-400">All skills</h2>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <SkillIconDragSource
            key={skill.id}
            skill={skill}
            dragPayload={{ source: 'catalog', skillId: skill.id }}
          />
        ))}
      </div>
    </section>
  )
}
import { SkillIconDragSource } from '@/components/skills/SkillIconDragSource'
import type { Skill } from '@/types/skills/skill'

type SkillCatalogGridProps = {
  skills: Skill[]
}

export function SkillCatalogGrid({ skills }: SkillCatalogGridProps) {
  return (
    <section aria-label="Learned skills">
      <h2 className="mb-2 text-sm font-medium text-stone-400">Learned skills</h2>
      {skills.length === 0 ? (
        <p className="text-sm text-stone-500">Unlock skills in the Skill tree tab to use them here.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <SkillIconDragSource
              key={skill.id}
              skill={skill}
              dragPayload={{ source: 'catalog', skillId: skill.id }}
            />
          ))}
        </div>
      )}
    </section>
  )
}
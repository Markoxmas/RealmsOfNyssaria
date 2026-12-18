import { SkillCard } from '@/components/skills/SkillCard'
import { defaultSkillsConfig } from '@/config/default/loaders/skills'

export function SkillsPage() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-5">
      <div>
        <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">Skills</h1>
        <p className="mt-1 text-sm text-stone-400">
          Combat abilities from world config. Preview of all defined skills.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {defaultSkillsConfig.skills.map((skill) => (
          <SkillCard key={skill.id} skill={skill} />
        ))}
      </div>
    </section>
  )
}
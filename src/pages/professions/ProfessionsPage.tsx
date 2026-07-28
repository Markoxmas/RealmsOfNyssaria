import { ProfessionCard } from '@/components/professions/ProfessionCard'
import { defaultProfessionsConfig } from '@/config/default/loaders/professions'

export function ProfessionsPage() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-5">
      <div>
        <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">Professions</h1>
        <p className="mt-1 text-sm text-stone-400">
          Train gathering professions and unlock higher-level materials.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {defaultProfessionsConfig.professions.map((profession) => (
          <ProfessionCard key={profession.id} profession={profession} />
        ))}
      </div>
    </section>
  )
}

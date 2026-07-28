import { CraftStackCell } from '@/components/professions/CraftStackCell'
import type { CraftStack } from '@/types/professions/craftStack'

type CraftQuadrantProps = {
  title: string
  stacks: CraftStack[]
}

export function CraftQuadrant({ title, stacks }: CraftQuadrantProps) {
  return (
    <div className="flex min-w-0 flex-col items-center">
      <p className="mb-1 text-xs tracking-wide text-stone-500 uppercase">{title}</p>
      <div className="flex flex-wrap justify-center gap-2">
        {stacks.map((stack) => (
          <CraftStackCell key={`${title}-${stack.id}`} stack={stack} />
        ))}
      </div>
    </div>
  )
}

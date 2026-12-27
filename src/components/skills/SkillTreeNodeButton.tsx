import { SkillHoverTooltip } from '@/components/skills/SkillHoverTooltip'
import { skillIconUrl } from '@/lib/skills/skillIconUrl'
import type { Skill } from '@/types/skills/skill'

type SkillTreeNodeButtonProps = {
  skill: Skill
  rank: number
  learned: boolean
  available: boolean
  requirementText?: string
  onLearn: () => void
}

export function SkillTreeNodeButton({
  skill,
  rank,
  learned,
  available,
  requirementText,
  onLearn,
}: SkillTreeNodeButtonProps) {
  const stateClass = learned
    ? 'border-amber-500/80 bg-stone-900 ring-1 ring-amber-600/50'
    : 'border-stone-700/70 bg-stone-950/70 opacity-45 grayscale'

  return (
    <SkillHoverTooltip skill={skill} className="inline-flex" requirementText={requirementText}>
      <div className="relative size-14">
        <button
          type="button"
          onClick={onLearn}
          disabled={!available}
          aria-label={
            learned
              ? `${skill.name} learned`
              : available
                ? `Learn ${skill.name}`
                : `${skill.name} locked`
          }
          className={`flex size-14 items-center justify-center rounded-sm border transition-colors ${stateClass} ${
            available ? 'cursor-pointer' : 'cursor-default'
          }`}
        >
          <img
            src={skillIconUrl(skill.icon)}
            alt=""
            className="size-12 object-contain pointer-events-none"
            draggable={false}
          />
        </button>
        <span className="pointer-events-none absolute right-0.5 bottom-0.5 min-w-3.5 rounded-sm bg-stone-950/90 px-0.5 text-center text-[10px] leading-3 tabular-nums text-amber-100">
          {rank}
        </span>
      </div>
    </SkillHoverTooltip>
  )
}

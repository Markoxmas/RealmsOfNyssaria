import { defaultSkillsById } from '@/config/default/loaders/skills'
import { formatSkillAffectedStatAmount } from '@/lib/skills/formatSkillAffectedStatAmount'
import { formatSkillOnUseTriggerLines } from '@/lib/skills/formatSkillOnUseTriggerSummary'
import { formatSkillScalingStatLabel } from '@/lib/skills/formatSkillScalingStatLabel'
import { formatSkillTimingSummary } from '@/lib/skills/formatSkillTimingSummary'
import { formatSkillTypeLabel } from '@/lib/skills/formatSkillTypeLabel'
import type { Skill } from '@/types/skills/skill'

type SkillTooltipPanelProps = {
  skill: Skill
  requirementText?: string
}

export function SkillTooltipPanel({ skill, requirementText }: SkillTooltipPanelProps) {
  const procLines = formatSkillOnUseTriggerLines(skill, defaultSkillsById)

  return (
    <div className="flex flex-col gap-1.5">
      <p className="font-serif text-base text-amber-50">{skill.name}</p>
      <p className="text-sm text-stone-400">
        {formatSkillTypeLabel(skill.skillType)} · {formatSkillTimingSummary(skill)}
      </p>

      {skill.skillType === 'buff' ? (
        <div className="text-sm text-stone-300">
          <p className="text-stone-500">Affects {skill.affected}</p>
          <ul className="mt-0.5 flex flex-col gap-0.5">
            {skill.affectedStats.map((entry) => (
              <li key={entry.stat}>
                <span className="text-stone-400">{entry.stat}</span>{' '}
                <span className="tabular-nums text-amber-100/90">
                  {formatSkillAffectedStatAmount(entry.amount)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="text-sm text-stone-300">
          <p>
            <span className="text-stone-500">Damage </span>
            {skill.baseDmg} + {skill.coefficient}×{' '}
            {formatSkillScalingStatLabel(skill.scalingStat)}
          </p>
          {'tickCount' in skill ? (
            <p>
              <span className="text-stone-500">Ticks </span>
              <span className="tabular-nums">{skill.tickCount}</span>
            </p>
          ) : null}
        </div>
      )}

      {procLines.length > 0 ? (
        <ul className="text-sm text-violet-200/90">
          {procLines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      ) : null}

      {requirementText ? <p className="text-sm text-red-400">{requirementText}</p> : null}
    </div>
  )
}
import { formatSkillAffectedStatAmount } from '@/lib/skills/formatSkillAffectedStatAmount'
import { formatSkillScalingStatLabel } from '@/lib/skills/formatSkillScalingStatLabel'
import { formatSkillTypeLabel } from '@/lib/skills/formatSkillTypeLabel'
import { skillIconUrl } from '@/lib/skills/skillIconUrl'
import { formatTaskCountdown } from '@/lib/tasks/formatTaskCountdown'
import type { Skill } from '@/types/skills/skill'
import type { SkillScalingStat } from '@/types/skills/skillScalingStat'

type SkillCardProps = {
  skill: Skill
}

type DamageSkillView = {
  baseDmg: number
  coefficient: number
  scalingStat: SkillScalingStat
}

function SkillDamageDetails({ skill }: { skill: DamageSkillView }) {
  return (
    <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-sm text-stone-300">
      <dt className="text-stone-500">Base damage</dt>
      <dd className="tabular-nums">{skill.baseDmg}</dd>
      <dt className="text-stone-500">Coefficient</dt>
      <dd className="tabular-nums">{skill.coefficient}</dd>
      <dt className="text-stone-500">Scales with</dt>
      <dd>{formatSkillScalingStatLabel(skill.scalingStat)}</dd>
    </dl>
  )
}

export function SkillCard({ skill }: SkillCardProps) {
  const timingLine = `CD ${formatTaskCountdown(skill.cooldown)} · ${skill.duration > 0 ? `Duration ${formatTaskCountdown(skill.duration)}` : 'Instant'}`

  return (
    <article className="flex gap-4 rounded-sm border border-stone-700/70 bg-stone-950/40 p-4">
      <div className="flex size-14 shrink-0 items-center justify-center rounded-sm border border-stone-700/60 bg-stone-900/80">
        <img
          src={skillIconUrl(skill.icon)}
          alt=""
          className="size-12 object-contain"
          draggable={false}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-serif text-lg text-amber-50">{skill.name}</h2>
          <span className="text-xs uppercase tracking-wide text-stone-500">{skill.id}</span>
        </div>
        <p className="text-sm text-stone-400">
          {formatSkillTypeLabel(skill.skillType)} · {timingLine}
        </p>

        {skill.skillType === 'buff' ? (
          <div className="text-sm text-stone-300">
            <p className="text-stone-500">Affects {skill.affected}</p>
            <ul className="mt-1 flex flex-col gap-0.5">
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
          <div className="flex flex-col gap-2">
            <SkillDamageDetails skill={skill} />
            {'tickCount' in skill ? (
              <p className="text-sm text-stone-400">
                Ticks: <span className="tabular-nums text-stone-200">{skill.tickCount}</span>
              </p>
            ) : null}
          </div>
        )}
      </div>
    </article>
  )
}
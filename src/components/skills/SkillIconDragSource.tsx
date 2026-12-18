import type { DragEvent } from 'react'
import { SkillHoverTooltip } from '@/components/skills/SkillHoverTooltip'
import { skillIconUrl } from '@/lib/skills/skillIconUrl'
import { serializeSkillDragPayload } from '@/lib/skills/parseSkillDragPayload'
import { skillDragPayloadMimeType } from '@/types/skills/skillDragPayload'
import type { Skill } from '@/types/skills/skill'
import type { SkillDragPayload } from '@/types/skills/skillDragPayload'

type SkillIconDragSourceProps = {
  skill: Skill
  dragPayload: SkillDragPayload
}

export function SkillIconDragSource({ skill, dragPayload }: SkillIconDragSourceProps) {
  function handleDragStart(event: DragEvent) {
    event.dataTransfer.setData(skillDragPayloadMimeType, serializeSkillDragPayload(dragPayload))
    event.dataTransfer.effectAllowed = 'move'
  }

  return (
    <SkillHoverTooltip skill={skill} className="inline-flex">
      <button
        type="button"
        draggable
        onDragStart={handleDragStart}
        className="flex size-14 cursor-grab items-center justify-center rounded-sm border border-stone-700/70 bg-stone-900/80 transition-colors hover:border-amber-800/40 hover:bg-stone-900 active:cursor-grabbing"
        aria-label={skill.name}
      >
        <img
          src={skillIconUrl(skill.icon)}
          alt=""
          className="size-12 object-contain pointer-events-none"
          draggable={false}
        />
      </button>
    </SkillHoverTooltip>
  )
}
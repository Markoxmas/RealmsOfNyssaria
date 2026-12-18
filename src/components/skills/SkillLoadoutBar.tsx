import type { DragEvent } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { SkillIconDragSource } from '@/components/skills/SkillIconDragSource'
import { defaultSkillsById } from '@/config/default/loaders/skills'
import { skillLoadoutDropped, selectSkillLoadout } from '@/features/skills/skillsSlice'
import { parseSkillDragPayload } from '@/lib/skills/parseSkillDragPayload'
import { skillLoadoutSlotCount } from '@/lib/skills/skillLoadoutSlotCount'
import { skillDragPayloadMimeType } from '@/types/skills/skillDragPayload'

export function SkillLoadoutBar() {
  const dispatch = useAppDispatch()
  const loadout = useAppSelector(selectSkillLoadout)

  function handleBarDragOver(event: DragEvent) {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }

  function handleBarDrop(event: DragEvent) {
    event.preventDefault()
    const drag = parseSkillDragPayload(event.dataTransfer.getData(skillDragPayloadMimeType))
    if (!drag) {
      return
    }
    dispatch(skillLoadoutDropped({ drag, target: { kind: 'bar' } }))
  }

  return (
    <section aria-label="Skill loadout">
      <h2 className="mb-2 text-sm font-medium text-stone-400">Loadout</h2>
      <div
        className="flex flex-wrap gap-2 rounded-sm border border-dashed border-stone-700/80 bg-stone-950/30 p-3"
        onDragOver={handleBarDragOver}
        onDrop={handleBarDrop}
      >
        {Array.from({ length: skillLoadoutSlotCount }, (_, slotIndex) => (
          <SkillLoadoutSlotCell key={slotIndex} slotIndex={slotIndex} skillId={loadout[slotIndex]} />
        ))}
      </div>
    </section>
  )
}

type SkillLoadoutSlotCellProps = {
  slotIndex: number
  skillId: string | null
}

function SkillLoadoutSlotCell({ slotIndex, skillId }: SkillLoadoutSlotCellProps) {
  const dispatch = useAppDispatch()
  const skill = skillId ? defaultSkillsById[skillId] : undefined

  function handleDragOver(event: DragEvent) {
    event.preventDefault()
    event.stopPropagation()
    event.dataTransfer.dropEffect = 'move'
  }

  function handleDrop(event: DragEvent) {
    event.preventDefault()
    event.stopPropagation()
    const drag = parseSkillDragPayload(event.dataTransfer.getData(skillDragPayloadMimeType))
    if (!drag) {
      return
    }
    dispatch(skillLoadoutDropped({ drag, target: { kind: 'slot', slotIndex } }))
  }

  if (skill) {
    return (
      <div onDragOver={handleDragOver} onDrop={handleDrop} className="flex">
        <SkillIconDragSource
          skill={skill}
          dragPayload={{ source: 'loadout', skillId: skill.id, slotIndex }}
        />
      </div>
    )
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className="flex size-14 items-center justify-center rounded-sm border border-stone-700/50 bg-stone-950/50"
      aria-label={`Empty loadout slot ${slotIndex + 1}`}
    />
  )
}
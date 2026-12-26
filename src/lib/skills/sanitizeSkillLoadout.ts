import { createEmptySkillLoadout } from '@/lib/skills/createEmptySkillLoadout'
import type { SkillLoadout } from '@/types/skills/skillLoadout'
import { skillLoadoutSlotCount } from '@/types/skills/skillLoadoutSlotCount'

type KnownSkills = Readonly<Record<string, unknown>>

/** Drops unknown ids, dedupes by slot order, and keeps five slots for restore from save data. */
export function sanitizeSkillLoadout(
  raw: unknown,
  knownSkillsById: KnownSkills,
): SkillLoadout {
  const next = createEmptySkillLoadout()
  if (!Array.isArray(raw)) {
    return next
  }

  const seen = new Set<string>()

  for (let index = 0; index < skillLoadoutSlotCount; index += 1) {
    const entry = index < raw.length ? raw[index] : null
    if (typeof entry !== 'string' || entry.length === 0) {
      continue
    }
    if (!Object.hasOwn(knownSkillsById, entry) || seen.has(entry)) {
      continue
    }

    seen.add(entry)
    next[index as 0 | 1 | 2 | 3 | 4] = entry
  }

  return next
}
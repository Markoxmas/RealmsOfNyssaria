import { createEmptySkillLoadout } from '@/lib/skills/createEmptySkillLoadout'
import type { SkillLoadout } from '@/types/skills/skillLoadout'

/** Combat is skills-only; use these loadouts in battle sim tests so fights finish quickly. */

/** Loadout with Arcane Bolt in slot 1 for battle simulations in tests. */
export function defaultTestSkillLoadout(): SkillLoadout {
  const loadout = createEmptySkillLoadout()
  loadout[0] = 'arcane-bolt'
  return loadout
}

/** Monster loadout with Crushing Blow in slot 1 (skills-only combat). */
export function defaultTestMonsterSkillLoadout(): SkillLoadout {
  const loadout = createEmptySkillLoadout()
  loadout[0] = 'crushing-blow'
  return loadout
}
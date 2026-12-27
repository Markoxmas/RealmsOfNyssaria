import type { SkillLoadout } from '@/types/skills/skillLoadout'

export function replaceSkillIdInLoadout(
  loadout: SkillLoadout,
  replacesSkillId: string,
  grantsSkillId: string,
): SkillLoadout {
  return loadout.map((skillId) => (skillId === replacesSkillId ? grantsSkillId : skillId)) as SkillLoadout
}

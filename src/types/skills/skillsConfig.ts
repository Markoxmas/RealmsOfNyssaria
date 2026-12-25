import type { Skill } from '@/types/skills/skill'

export type SkillsConfig = {
  /** Milliseconds after an instant physical attack before another skill can start. */
  globalCooldownMs: number
  skills: Skill[]
}
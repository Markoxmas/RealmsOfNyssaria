export type BattleSkillSlotPlayback = {
  skillId: string | null
  cooldownRemainingMs: number
  isCasting: boolean
}

export type BattleCastPlayback = {
  skillId: string
  skillName: string
  startedAt: number
  endsAt: number
  progress: number
}

export type BattleSkillPlaybackState = {
  casting: BattleCastPlayback | null
  slots: BattleSkillSlotPlayback[]
}

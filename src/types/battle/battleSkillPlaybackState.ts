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
  /** Channels drain from full to empty; casts fill from empty to full. */
  isChanneling: boolean
}

export type BattleSkillPlaybackState = {
  casting: BattleCastPlayback | null
  slots: BattleSkillSlotPlayback[]
}

export type BattleBuffPlayback = {
  skillId: string
  skillName: string
  icon: string
  remainingMs: number
}

export type BattleBuffPlaybackState = {
  characterBuffs: BattleBuffPlayback[]
  monsterBuffs: BattleBuffPlayback[]
}

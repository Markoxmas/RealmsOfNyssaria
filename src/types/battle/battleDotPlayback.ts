export type BattleDotPlayback = {
  skillId: string
  skillName: string
  icon: string
  remainingMs: number
}

export type BattleDotPlaybackState = {
  characterDots: BattleDotPlayback[]
  monsterDots: BattleDotPlayback[]
}

/** Live game state used to display and unlock snapshot achievements. */
export type AchievementProgressContext = {
  professionLevelsById: Readonly<Record<string, number>>
  completedQuestIds: ReadonlySet<string>
  ownedPetIds: ReadonlySet<string>
  ownedMountIds: ReadonlySet<string>
}
/** MMORPG-style cooldown label: whole seconds remaining, rounded up. */
export function formatSkillCooldownSeconds(remainingMs: number): string | null {
  if (remainingMs <= 0) {
    return null
  }

  return String(Math.ceil(remainingMs / 1000))
}

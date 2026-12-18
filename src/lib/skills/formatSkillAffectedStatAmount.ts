export function formatSkillAffectedStatAmount(amount: number): string {
  const abs = Math.abs(amount)
  if (abs > 1) {
    return amount > 0 ? `+${amount}` : `${amount}`
  }

  const percent = Math.round(abs * 100)
  return amount > 0 ? `+${percent}%` : `-${percent}%`
}
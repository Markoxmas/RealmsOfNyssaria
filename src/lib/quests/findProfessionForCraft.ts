import type { Profession } from '@/types/professions/profession'

export function findProfessionForCraft(
  craftId: string,
  professions: readonly Profession[],
): Profession | undefined {
  return professions.find(
    (profession) => profession.kind === 'craft' && profession.items.includes(craftId),
  )
}

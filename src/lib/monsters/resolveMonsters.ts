import type { Monster } from '@/types/monsters/monster'

export function resolveMonsters(
  ids: string[],
  monstersById: Record<string, Monster>,
): Monster[] {
  return ids.flatMap((id) => {
    const monster = monstersById[id]
    return monster ? [monster] : []
  })
}

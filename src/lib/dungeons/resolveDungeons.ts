import type { Dungeon } from '@/types/dungeons/dungeon'

export function resolveDungeons(
  ids: string[],
  dungeonsById: Record<string, Dungeon>,
): Dungeon[] {
  return ids.flatMap((id) => {
    const dungeon = dungeonsById[id]
    return dungeon ? [dungeon] : []
  })
}

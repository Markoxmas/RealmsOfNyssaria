import type { Monster } from '@/types/monsters/monster'

/** Finds the first monster that can drop the given item. */
export function findMonsterDroppingItem(
  itemId: string,
  monsters: readonly Monster[],
): Monster | undefined {
  return monsters.find((monster) =>
    (monster.drops ?? []).some((drop) => drop.id === itemId && drop.dropRate > 0),
  )
}

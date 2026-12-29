/** How a mount affects movement; pairs with terrain rules in lib/map travel pathfinding. */
export type MountType = 'general' | 'grass' | 'desert' | 'swamp' | 'sea' | 'mountain'

export const mountTypeIds: MountType[] = [
  'general',
  'grass',
  'desert',
  'swamp',
  'sea',
  'mountain',
]
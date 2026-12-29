/** How a mount affects movement; pairs with terrain rules in plan 003. */
export type MountType = 'general' | 'grass' | 'desert' | 'swamp' | 'sea' | 'mountain'

export const mountTypeIds: MountType[] = [
  'general',
  'grass',
  'desert',
  'swamp',
  'sea',
  'mountain',
]
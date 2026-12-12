/** Keeps socketed gems packed from index 0; empty sockets are only at the end. */
export function compactEquipmentGemSockets(
  currentGems: string[],
  gemSlotCount: number,
): string[] {
  const filled: string[] = []

  for (let socketIndex = 0; socketIndex < gemSlotCount; socketIndex += 1) {
    const gemId = currentGems[socketIndex]
    if (gemId !== undefined) {
      filled.push(gemId)
    }
  }

  return filled
}
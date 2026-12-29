/** Rewrites legacy `equipment.wings` to the empty `mount` slot used after wings were removed. */
export function migratePersistedWingsEquipmentSlot(value: unknown): unknown {
  if (typeof value !== 'object' || value === null) {
    return value
  }

  const state = value as Record<string, unknown>
  const characterState = state.character
  if (typeof characterState !== 'object' || characterState === null) {
    return value
  }

  const characterRecord = characterState as Record<string, unknown>
  const character = characterRecord.character
  if (typeof character !== 'object' || character === null) {
    return value
  }

  const characterData = character as Record<string, unknown>
  const equipment = characterData.equipment
  if (typeof equipment !== 'object' || equipment === null) {
    return value
  }

  const equipmentRecord = { ...(equipment as Record<string, unknown>) }
  if (!('mount' in equipmentRecord)) {
    equipmentRecord.mount = null
  } else if (equipmentRecord.mount !== null) {
    equipmentRecord.mount = null
  }

  delete equipmentRecord.wings

  return {
    ...state,
    character: {
      ...characterRecord,
      character: {
        ...characterData,
        equipment: equipmentRecord,
      },
    },
  }
}

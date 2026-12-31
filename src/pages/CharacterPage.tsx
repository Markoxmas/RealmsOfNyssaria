import { useState } from 'react'
import { useAppSelector } from '@/app/hooks'
import { CharacterActivePetBuffsRow } from '@/components/character/CharacterActivePetBuffsRow'
import { CharacterEquipmentCircle } from '@/components/character/CharacterEquipmentCircle'
import { CharacterExpBar } from '@/components/character/CharacterExpBar'
import { CharacterHpBar } from '@/components/character/CharacterHpBar'
import { CharacterResourceBar } from '@/components/character/CharacterResourceBar'
import { CharacterStatsTable } from '@/components/character/CharacterStatsTable'
import { EquipItemModal } from '@/components/character/EquipItemModal'
import { selectCharacter, selectCharacterEquipment } from '@/features/character/characterSlice'
import { selectOwnedMounts } from '@/features/mounts/mountsSlice'
import { selectActivePetBuffAbilityKeys } from '@/features/pets/petsSlice'
import { getGameClass } from '@/lib/character/getGameClass'
import { expRequiredForCharacterLevel } from '@/lib/game/expRequiredForCharacterLevel'
import { isCharacterAtMaxLevel } from '@/lib/game/isCharacterAtMaxLevel'
import { getActiveMountAtLocation } from '@/lib/mounts/getActiveMountAtLocation'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'

export function CharacterPage() {
  const character = useAppSelector(selectCharacter)
  const equipment = useAppSelector(selectCharacterEquipment)
  const ownedMounts = useAppSelector(selectOwnedMounts)
  const activePetBuffAbilityKeys = useAppSelector(selectActivePetBuffAbilityKeys)
  const activeMount = getActiveMountAtLocation(character.mapLocation, ownedMounts)
  const [selectedSlotId, setSelectedSlotId] = useState<EquipmentSlotId | null>(null)
  const atMaxLevel = isCharacterAtMaxLevel(character.level)
  const expToLevel = atMaxLevel ? 0 : expRequiredForCharacterLevel(character.level)
  const combatResource = getGameClass(character.classId).combatResource

  return (
    <section className="mx-auto flex w-full max-w-lg flex-col gap-5">
      <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">{character.name}</h1>
      <CharacterActivePetBuffsRow activeBuffAbilityKeys={activePetBuffAbilityKeys} />
      <CharacterHpBar hp={character.hp} totalHp={character.totalHp} />
      <CharacterResourceBar
        label={combatResource.name}
        resource={character.resource}
        totalResource={character.totalResource}
        barColor={combatResource.barColor}
      />
      <CharacterExpBar
        level={character.level}
        exp={character.exp}
        expToLevel={expToLevel}
        atMaxLevel={atMaxLevel}
      />
      <CharacterEquipmentCircle
        classId={character.classId}
        equipment={equipment}
        activeMount={activeMount}
        onSelectSlot={setSelectedSlotId}
      />
      <CharacterStatsTable character={character} />

      {selectedSlotId ? (
        <EquipItemModal slotId={selectedSlotId} onClose={() => setSelectedSlotId(null)} />
      ) : null}
    </section>
  )
}

import { useAppSelector } from '@/app/hooks'
import { CharacterEquipmentCircle } from '@/components/character/CharacterEquipmentCircle'
import { CharacterHpBar } from '@/components/character/CharacterHpBar'
import { selectCharacter, selectCharacterEquipment } from '@/features/character/characterSlice'

export function CharacterPage() {
  const character = useAppSelector(selectCharacter)
  const equipment = useAppSelector(selectCharacterEquipment)

  return (
    <section className="mx-auto flex w-full max-w-lg flex-col gap-5">
      <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">{character.name}</h1>
      <CharacterHpBar hp={character.hp} totalHp={character.totalHp} />
      <CharacterEquipmentCircle equipment={equipment} />
    </section>
  )
}

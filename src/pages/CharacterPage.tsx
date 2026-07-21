import { useAppSelector } from '@/app/hooks'
import { CharacterHpBar } from '@/components/character/CharacterHpBar'
import { selectCharacter } from '@/features/character/characterSlice'

export function CharacterPage() {
  const character = useAppSelector(selectCharacter)

  return (
    <section className="mx-auto flex w-full max-w-md flex-col gap-5">
      <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">{character.name}</h1>
      <CharacterHpBar hp={character.hp} totalHp={character.totalHp} />
    </section>
  )
}

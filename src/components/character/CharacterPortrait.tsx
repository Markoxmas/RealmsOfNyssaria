import { getCharacterPortraitUrl } from '@/lib/character/getCharacterPortraitUrl'
import { getGameClass } from '@/lib/character/getGameClass'
import type { CharacterClassId } from '@/types/character/characterClassId'

type CharacterPortraitProps = {
  classId: CharacterClassId
}

export function CharacterPortrait({ classId }: CharacterPortraitProps) {
  const gameClass = getGameClass(classId)

  return (
    <div className="flex h-full w-full max-w-[10.5rem] items-center justify-center sm:max-w-[12rem]">
      <img
        src={getCharacterPortraitUrl(gameClass.image)}
        alt={gameClass.name}
        className="max-h-full max-w-full object-contain"
        draggable={false}
      />
    </div>
  )
}
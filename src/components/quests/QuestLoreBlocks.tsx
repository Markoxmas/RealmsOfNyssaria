import { questLoreImageUrl } from '@/lib/quests/questLoreImageUrl'
import type { QuestLorePage } from '@/types/quests/questLoreBlock'

type QuestLoreBlocksProps = {
  page: QuestLorePage
}

export function QuestLoreBlocks({ page }: QuestLoreBlocksProps) {
  return (
    <div className="flex flex-col gap-4">
      {page.map((block, blockIndex) => {
        if ('text' in block) {
          return (
            <p key={`text-${blockIndex}`} className="text-sm leading-relaxed text-stone-300">
              {block.text}
            </p>
          )
        }

        return (
          <img
            key={`image-${block.image}`}
            src={questLoreImageUrl(block.image)}
            alt=""
            className="mx-auto block h-auto w-auto max-h-80 max-w-full"
          />
        )
      })}
    </div>
  )
}
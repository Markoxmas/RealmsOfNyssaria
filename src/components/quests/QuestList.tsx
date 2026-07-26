import { QuestListCard } from '@/components/quests/QuestListCard'
import type { Quest } from '@/types/quests/quest'

type QuestListProps = {
  quests: Quest[]
  emptyMessage: string
}

export function QuestList({ quests, emptyMessage }: QuestListProps) {
  if (quests.length === 0) {
    return <p className="text-sm text-stone-400">{emptyMessage}</p>
  }

  return (
    <div className="flex flex-col gap-2">
      {quests.map((quest) => (
        <QuestListCard key={quest.id} questId={quest.id} title={quest.title} />
      ))}
    </div>
  )
}

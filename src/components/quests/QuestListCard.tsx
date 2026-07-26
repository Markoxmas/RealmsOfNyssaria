import { Link } from 'react-router-dom'

type QuestListCardProps = {
  questId: string
  title: string
}

export function QuestListCard({ questId, title }: QuestListCardProps) {
  return (
    <Link
      to={`/quests/${questId}`}
      className="block w-full rounded-sm border border-stone-600/80 bg-stone-950/30 px-4 py-3 transition-colors hover:border-amber-700/50 hover:bg-stone-900/50"
    >
      <span className="font-serif text-base text-amber-50">{title}</span>
    </Link>
  )
}

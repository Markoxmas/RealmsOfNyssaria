import { Link } from 'react-router-dom'
import { getBookOfKnowledgeHref } from '@/lib/bookOfKnowledge/getBookOfKnowledgeHref'
import type { BookOfKnowledgeTabId } from '@/types/bookOfKnowledge/bookOfKnowledgeTabId'

type BookOfKnowledgeListRowProps = {
  tab: BookOfKnowledgeTabId
  entryId: string
  title: string
  subtitle?: string
}

export function BookOfKnowledgeListRow({ tab, entryId, title, subtitle }: BookOfKnowledgeListRowProps) {
  return (
    <Link
      to={getBookOfKnowledgeHref(tab, entryId)}
      className="block rounded-sm border border-stone-700/70 bg-stone-950/40 px-4 py-3 transition-colors hover:bg-stone-900/50"
    >
      <span className="block font-serif text-lg text-amber-50">{title}</span>
      {subtitle ? <span className="mt-0.5 block text-sm text-stone-400">{subtitle}</span> : null}
    </Link>
  )
}

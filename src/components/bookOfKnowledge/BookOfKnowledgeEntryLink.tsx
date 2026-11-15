import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { getBookOfKnowledgeHref } from '@/lib/bookOfKnowledge/getBookOfKnowledgeHref'
import type { BookOfKnowledgeTabId } from '@/types/bookOfKnowledge/bookOfKnowledgeTabId'

type BookOfKnowledgeEntryLinkProps = {
  tab: BookOfKnowledgeTabId
  entryId: string
  children: ReactNode
  className?: string
}

export function BookOfKnowledgeEntryLink({
  tab,
  entryId,
  children,
  className = 'text-amber-200/90 hover:text-amber-100',
}: BookOfKnowledgeEntryLinkProps) {
  return (
    <Link to={getBookOfKnowledgeHref(tab, entryId)} className={className}>
      {children}
    </Link>
  )
}

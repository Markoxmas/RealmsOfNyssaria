import { bookOfKnowledgeTabLabel } from '@/lib/bookOfKnowledge/bookOfKnowledgeTabLabels'
import type { BookOfKnowledgeTabId } from '@/types/bookOfKnowledge/bookOfKnowledgeTabId'

type BookOfKnowledgeComingSoonTabProps = {
  tabId: BookOfKnowledgeTabId
}

export function BookOfKnowledgeComingSoonTab({ tabId }: BookOfKnowledgeComingSoonTabProps) {
  return (
    <p className="text-sm text-stone-400">
      The <span className="text-stone-200">{bookOfKnowledgeTabLabel(tabId)}</span> catalog is not
      ready yet. Check the Map tab for regional guides in the meantime.
    </p>
  )
}

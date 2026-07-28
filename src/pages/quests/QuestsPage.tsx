import { useAppSelector } from '@/app/hooks'
import { QuestList } from '@/components/quests/QuestList'
import { QuestSectionAccordion } from '@/components/quests/QuestSectionAccordion'
import { defaultQuestsConfig } from '@/config/default/loaders/quests'
import { selectQuestEntries } from '@/features/quests/questsSlice'

export function QuestsPage() {
  const entries = useAppSelector(selectQuestEntries)
  const availableQuests = defaultQuestsConfig.quests.filter((quest) => !entries[quest.id])
  const ongoingQuests = defaultQuestsConfig.quests.filter(
    (quest) => entries[quest.id]?.status === 'ongoing',
  )
  const completedQuests = defaultQuestsConfig.quests.filter(
    (quest) => entries[quest.id]?.status === 'completed',
  )

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-5">
      <div>
        <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">Quests</h1>
        <p className="mt-1 text-sm text-stone-400">
          Track ongoing work, pick up new quests, and review what you have finished.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <QuestSectionAccordion title="Ongoing Quests" count={ongoingQuests.length}>
          <QuestList quests={ongoingQuests} emptyMessage="No ongoing quests." />
        </QuestSectionAccordion>

        <QuestSectionAccordion title="Available Quests" count={availableQuests.length}>
          <QuestList quests={availableQuests} emptyMessage="No available quests." />
        </QuestSectionAccordion>

        <QuestSectionAccordion title="Completed Quests" count={completedQuests.length}>
          <QuestList quests={completedQuests} emptyMessage="No completed quests yet." />
        </QuestSectionAccordion>
      </div>
    </section>
  )
}

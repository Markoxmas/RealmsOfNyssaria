import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { SkillTreeGraph } from '@/components/skills/SkillTreeGraph'
import { SubclassPicker } from '@/components/skills/SubclassPicker'
import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'
import { learnSkillTreeNode } from '@/features/skills/learnSkillTreeNode'
import { selectSkillPointsUnspent } from '@/features/skills/selectSkillPointsUnspent'
import { selectSkillTreeRanks } from '@/features/skills/skillsSlice'
import { selectCharacter } from '@/features/character/characterSlice'
import { getSkillTreeForSubclass } from '@/lib/skills/getSkillTreeForSubclass'

export function SkillTreePanel() {
  const dispatch = useAppDispatch()
  const characterClassId = useAppSelector((state) => selectCharacter(state).classId)
  const characterSubclassId = useAppSelector((state) => selectCharacter(state).subclassId)
  const ranks = useAppSelector(selectSkillTreeRanks)
  const unspentPoints = useAppSelector(selectSkillPointsUnspent)

  if (!characterSubclassId) {
    return <SubclassPicker />
  }

  const tree = getSkillTreeForSubclass(
    defaultSkillTreesConfig.skillTrees,
    characterClassId,
    characterSubclassId,
  )

  if (!tree) {
    return <p className="text-sm text-stone-400">No skill tree is configured for this subclass.</p>
  }

  return (
    <section aria-label="Skill tree" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="font-serif text-lg text-amber-50">{tree.name}</h2>
          <p className="mt-1 text-sm text-stone-400">{tree.description}</p>
        </div>
        <p className="text-sm text-amber-100/90">
          Skill points: <span className="tabular-nums">{unspentPoints}</span>
        </p>
      </div>
      <SkillTreeGraph
        tree={tree}
        ranks={ranks}
        unspentPoints={unspentPoints}
        onLearnNode={(nodeId) => {
          dispatch(learnSkillTreeNode(nodeId))
        }}
      />
    </section>
  )
}

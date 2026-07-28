import { useState } from 'react'
import { useAppSelector } from '@/app/hooks'
import { CraftRecipeList } from '@/components/professions/CraftRecipeList'
import { ProfessionCatalogList } from '@/components/professions/ProfessionCatalogList'
import { ProfessionExpBar } from '@/components/professions/ProfessionExpBar'
import { defaultItemsById } from '@/config/default/loaders/items'
import { selectProfessionProgress } from '@/features/professions/professionsSlice'
import { expRequiredForProfessionLevel } from '@/lib/professions/expRequiredForProfessionLevel'
import { resolveProfessionCatalogItems } from '@/lib/professions/resolveProfessionCatalogItems'
import type { Profession } from '@/types/professions/profession'

type ProfessionCardProps = {
  profession: Profession
}

export function ProfessionCard({ profession }: ProfessionCardProps) {
  const [open, setOpen] = useState(false)
  const progress = useAppSelector((state) => selectProfessionProgress(state, profession.id))
  const level = progress?.level ?? 1
  const exp = progress?.exp ?? 0
  const atMaxLevel = level >= profession.maxLevel
  const expToLevel = expRequiredForProfessionLevel(
    profession.baseExp,
    profession.expConst,
    level,
  )
  const gatherItems =
    profession.kind === 'gather'
      ? resolveProfessionCatalogItems(profession, defaultItemsById)
      : []

  return (
    <div className="overflow-hidden rounded-sm border border-stone-700/70 bg-stone-950/40">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex w-full flex-col gap-3 px-4 py-4 text-left transition-colors hover:bg-stone-900/50"
      >
        <div className="flex w-full items-baseline justify-between gap-3">
          <span className="font-serif text-xl text-amber-50">{profession.name}</span>
          <span className="flex items-center gap-3">
            <span className="text-sm text-stone-300 tabular-nums">
              Lvl: {level}/{profession.maxLevel}
            </span>
            <span aria-hidden className="text-stone-400">
              {open ? '−' : '+'}
            </span>
          </span>
        </div>

        {atMaxLevel ? (
          <p className="text-sm text-stone-400">Max level reached</p>
        ) : (
          <ProfessionExpBar exp={exp} expToLevel={expToLevel} />
        )}
      </button>

      {open ? (
        <div className="border-t border-stone-700/60 px-4 py-4">
          <h3 className="mb-2 text-xs tracking-wide text-stone-500 uppercase">
            {profession.kind === 'craft' ? 'Recipes' : 'Items'}
          </h3>
          {profession.kind === 'craft' ? (
            <CraftRecipeList profession={profession} professionLevel={level} />
          ) : (
            <ProfessionCatalogList items={gatherItems} professionLevel={level} />
          )}
        </div>
      ) : null}
    </div>
  )
}

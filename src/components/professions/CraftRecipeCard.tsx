import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { AmountStepper } from '@/components/AmountStepper'
import { CraftQuadrant } from '@/components/professions/CraftQuadrant'
import { ProfessionLockedItemRow } from '@/components/professions/ProfessionLockedItemRow'
import { selectInventorySlots } from '@/features/inventory/inventorySlice'
import { queueCraftFromInventory } from '@/features/professions/queueCraftFromInventory'
import { getMaxCraftAmount } from '@/lib/professions/getMaxCraftAmount'
import { countItemInSlots } from '@/lib/inventory/countItemInSlots'
import { formatDurationMs } from '@/lib/professions/formatDurationMs'
import type { Craft } from '@/types/professions/craft'

type CraftRecipeCardProps = {
  professionId: string
  professionName: string
  craft: Craft
  professionLevel: number
}

export function CraftRecipeCard({
  professionId,
  professionName,
  craft,
  professionLevel,
}: CraftRecipeCardProps) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const slots = useAppSelector(selectInventorySlots)
  const unlocked = professionLevel >= craft.level
  const maxAmount = unlocked ? getMaxCraftAmount(slots, craft.materials) : 0
  const [amount, setAmount] = useState(0)

  const materialHave = craft.materials.map((stack) => ({
    id: stack.id,
    amount: countItemInSlots(slots, stack.id),
  }))
  const outputHave = craft.output.map((stack) => ({
    id: stack.id,
    amount: countItemInSlots(slots, stack.id),
  }))

  useEffect(() => {
    if (amount > maxAmount) {
      setAmount(maxAmount)
    }
  }, [amount, maxAmount])

  if (!unlocked) {
    return <ProfessionLockedItemRow level={craft.level} />
  }

  function handleCraft() {
    if (amount <= 0) {
      return
    }

    const queued = dispatch(
      queueCraftFromInventory({
        professionId,
        professionName,
        craftId: craft.id,
        amount,
        professionLevel,
      }),
    )

    if (queued) {
      setAmount(0)
      navigate('/tasks')
    }
  }

  return (
    <div className="flex flex-col items-center gap-3 rounded-sm border border-stone-100 bg-stone-950/20 px-3 py-3">
      <div className="mx-auto grid w-full max-w-xs grid-cols-2 gap-x-4 gap-y-3 px-2 sm:max-w-sm sm:gap-x-6">
        <CraftQuadrant title="Materials" stacks={craft.materials} />
        <CraftQuadrant title="You have" stacks={materialHave} />
        <CraftQuadrant title="Output" stacks={craft.output} />
        <CraftQuadrant title="You have" stacks={outputHave} />
      </div>

      <p className="text-center text-sm text-stone-400">
        {formatDurationMs(craft.duration)} · +{craft.exp} exp
      </p>

      <div className="flex items-center justify-center gap-3">
        <AmountStepper value={amount} onChange={setAmount} max={maxAmount} />
        <button
          type="button"
          disabled={amount <= 0}
          onClick={handleCraft}
          className="rounded-sm border border-amber-700/60 bg-amber-900/40 px-4 py-2 text-sm text-amber-50 transition-colors hover:bg-amber-800/50 disabled:cursor-not-allowed disabled:border-stone-700 disabled:bg-stone-900/40 disabled:text-stone-500"
        >
          Craft
        </button>
      </div>
    </div>
  )
}

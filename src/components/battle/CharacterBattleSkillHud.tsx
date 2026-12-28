import { BattleCastBar } from '@/components/battle/BattleCastBar'
import { BattleConsumableBar } from '@/components/battle/BattleConsumableBar'
import { BattleSkillBar } from '@/components/battle/BattleSkillBar'
import { defaultSkillsById } from '@/config/default/loaders/skills'
import { getBattleConsumablePlaybackState } from '@/lib/battle/getBattleConsumablePlaybackState'
import { getBattleConsumableStockAtPlayback } from '@/lib/battle/getBattleConsumableStockAtPlayback'
import { getBattleSkillPlaybackState } from '@/lib/battle/getBattleSkillPlaybackState'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { ConsumableLoadout } from '@/types/skills/consumableLoadout'
import type { SkillLoadout } from '@/types/skills/skillLoadout'

type CharacterBattleSkillHudProps = {
  events: BattleEvent[]
  nowMs: number
  battleIndex: number
  loadout: SkillLoadout
  consumableLoadout: ConsumableLoadout
  inventorySlots: InventorySlot[]
  consumableInventoryEventCursor: number
  isComplete: boolean
  isBetweenBattles: boolean
}

export function CharacterBattleSkillHud({
  events,
  nowMs,
  battleIndex,
  loadout,
  consumableLoadout,
  inventorySlots,
  consumableInventoryEventCursor,
  isComplete,
  isBetweenBattles,
}: CharacterBattleSkillHudProps) {
  const playback = getBattleSkillPlaybackState({
    events,
    nowMs,
    battleIndex,
    loadout,
    skillsById: defaultSkillsById,
    isComplete,
    isBetweenBattles,
  })

  const consumablePlayback = getBattleConsumablePlaybackState({
    events,
    nowMs,
    loadout: consumableLoadout,
    isComplete,
  })

  const consumableStock = getBattleConsumableStockAtPlayback({
    inventorySlots,
    loadout: consumableLoadout,
    events,
    nowMs,
    inventoryUsesProcessedUpToIndex: consumableInventoryEventCursor,
  })

  return (
    <div className="mt-1 flex flex-col gap-2">
      <BattleCastBar casting={playback.casting} />
      <BattleSkillBar slots={playback.slots} />
      <BattleConsumableBar slots={consumablePlayback} stockByItemId={consumableStock} />
    </div>
  )
}

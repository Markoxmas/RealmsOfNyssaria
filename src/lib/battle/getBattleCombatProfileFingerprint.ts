import { characterToBattleCharacter } from '@/lib/battle/characterToBattleCharacter'
import type { Character } from '@/types/character/character'
import type { ConsumableLoadout } from '@/types/skills/consumableLoadout'
import type { SkillLoadout } from '@/types/skills/skillLoadout'

/** Stable string for detecting battle-relevant character and loadout changes. */
export function getBattleCombatProfileFingerprint(
  character: Character,
  skillLoadout: SkillLoadout,
  combatConsumables?: {
    consumableLoadout: ConsumableLoadout
    autoUseHpThresholdPercent: number
    autoUseResourceThresholdPercent: number
  },
): string {
  const battle = characterToBattleCharacter(character, skillLoadout)

  return JSON.stringify({
    level: battle.level,
    atk: battle.atk,
    lowAtk: battle.lowAtk,
    highAtk: battle.highAtk,
    def: battle.def,
    maxHp: battle.maxHp,
    maxResource: battle.maxResource,
    critRate: battle.critRate,
    critDamage: battle.critDamage,
    blockRate: battle.blockRate,
    absorb: battle.absorb,
    bloodsuck: battle.bloodsuck,
    atkIntervalMs: battle.atkIntervalMs,
    scalingStr: battle.scalingStr,
    scalingDex: battle.scalingDex,
    scalingInt: battle.scalingInt,
    skillLoadout: battle.skillLoadout,
    consumableLoadout: combatConsumables?.consumableLoadout ?? null,
    autoUseHpThresholdPercent: combatConsumables?.autoUseHpThresholdPercent ?? null,
    autoUseResourceThresholdPercent: combatConsumables?.autoUseResourceThresholdPercent ?? null,
  })
}

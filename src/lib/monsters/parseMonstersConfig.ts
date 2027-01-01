import { parse } from 'yaml'
import { isBossRespawnInterval } from '@/lib/bosses/isBossRespawnInterval'
import { parseReputationGrants } from '@/lib/reputation/parseReputationGrants'
import type { Monster } from '@/types/monsters/monster'
import type { MonsterItemDrop } from '@/types/monsters/monsterItemDrop'
import type { MonstersConfig } from '@/types/monsters/monstersConfig'

type RawMonstersConfig = {
  monsters?: unknown
}

function isMonsterItemDrop(value: unknown): value is MonsterItemDrop {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const drop = value as Record<string, unknown>

  return (
    typeof drop.id === 'string' &&
    drop.id.length > 0 &&
    typeof drop.dropRate === 'number' &&
    Number.isFinite(drop.dropRate) &&
    drop.dropRate >= 0 &&
    drop.dropRate <= 1
  )
}

function isMonsterSkillIds(value: unknown): value is string[] {
  if (!Array.isArray(value) || value.length < 1 || value.length > 5) {
    return false
  }

  const ids = value.filter((entry): entry is string => typeof entry === 'string' && entry.length > 0)
  return ids.length === value.length && new Set(ids).size === ids.length
}

function isMonster(value: unknown): value is Monster {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const monster = value as Record<string, unknown>
  const hasValidDrops =
    monster.drops === undefined ||
    (Array.isArray(monster.drops) && monster.drops.every(isMonsterItemDrop))
  const hasValidRespawn =
    monster.respawnInterval === undefined || isBossRespawnInterval(monster.respawnInterval)
  const hasValidSkills = isMonsterSkillIds(monster.skills)

  return (
    typeof monster.id === 'string' &&
    monster.id.length > 0 &&
    typeof monster.name === 'string' &&
    monster.name.length > 0 &&
    typeof monster.image === 'string' &&
    monster.image.length > 0 &&
    typeof monster.level === 'number' &&
    Number.isInteger(monster.level) &&
    monster.level > 0 &&
    typeof monster.hp === 'number' &&
    Number.isFinite(monster.hp) &&
    monster.hp > 0 &&
    typeof monster.atk === 'number' &&
    Number.isFinite(monster.atk) &&
    monster.atk >= 0 &&
    typeof monster.lowAtk === 'number' &&
    Number.isFinite(monster.lowAtk) &&
    monster.lowAtk > 0 &&
    typeof monster.highAtk === 'number' &&
    Number.isFinite(monster.highAtk) &&
    monster.highAtk > 0 &&
    typeof monster.lowGold === 'number' &&
    Number.isInteger(monster.lowGold) &&
    monster.lowGold >= 0 &&
    typeof monster.highGold === 'number' &&
    Number.isInteger(monster.highGold) &&
    monster.highGold >= 0 &&
    monster.highGold >= monster.lowGold &&
    typeof monster.exp === 'number' &&
    Number.isInteger(monster.exp) &&
    monster.exp >= 0 &&
    hasValidDrops &&
    hasValidRespawn &&
    hasValidSkills
  )
}

function attachMonsterReputation(
  monster: Monster,
  raw: Record<string, unknown>,
  knownReputationIds?: ReadonlySet<string>,
): Monster {
  const reputationOnKill = parseReputationGrants(raw.reputationOnKill, {
    knownReputationIds,
    sourceLabel: `Monster "${monster.id}"`,
    fieldName: 'reputationOnKill',
  })

  return reputationOnKill ? { ...monster, reputationOnKill } : monster
}

export function parseMonstersConfig(
  yamlText: string,
  options?: {
    knownItemIds?: ReadonlySet<string>
    knownSkillIds?: ReadonlySet<string>
    knownReputationIds?: ReadonlySet<string>
  },
): MonstersConfig {
  const raw = parse(yamlText) as RawMonstersConfig

  if (!Array.isArray(raw.monsters) || !raw.monsters.every(isMonster)) {
    throw new Error('Monsters config "monsters" must be an array of monsters.')
  }

  const ids = raw.monsters.map((monster) => monster.id)
  if (new Set(ids).size !== ids.length) {
    throw new Error('Monsters config monster ids must be unique.')
  }

  if (options?.knownItemIds) {
    for (const monster of raw.monsters) {
      for (const drop of monster.drops ?? []) {
        if (!options.knownItemIds.has(drop.id)) {
          throw new Error(
            `Monsters config monster "${monster.id}" references unknown item id "${drop.id}".`,
          )
        }
      }
    }
  }

  if (options?.knownSkillIds) {
    for (const monster of raw.monsters) {
      for (const skillId of monster.skills ?? []) {
        if (!options.knownSkillIds.has(skillId)) {
          throw new Error(
            `Monsters config monster "${monster.id}" references unknown skill id "${skillId}".`,
          )
        }
      }
    }
  }

  const monsters = raw.monsters.map((entry) =>
    attachMonsterReputation(entry, entry as Record<string, unknown>, options?.knownReputationIds),
  )

  return {
    monsters,
  }
}

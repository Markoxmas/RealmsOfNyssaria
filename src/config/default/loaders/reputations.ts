import reputationsYaml from '../yaml/reputations.yaml?raw'
import { parseReputationsConfig } from '@/lib/reputation/parseReputationsConfig'
import type { Reputation } from '@/types/reputation/reputation'

export const defaultReputationsConfig = parseReputationsConfig(reputationsYaml)

export const defaultReputationsById: Record<string, Reputation> = Object.fromEntries(
  defaultReputationsConfig.reputations.map((reputation) => [reputation.id, reputation]),
)
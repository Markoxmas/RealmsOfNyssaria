import reputationsYaml from '../yaml/reputations.yaml?raw'
import { parseReputationsConfig } from '@/lib/reputation/parseReputationsConfig'

const reputationIdsFromYaml = parseReputationsConfig(reputationsYaml).reputations.map(
  (reputation) => reputation.id,
)

export const defaultKnownReputationIds = new Set(reputationIdsFromYaml)
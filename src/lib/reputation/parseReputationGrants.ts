import type { ReputationGrant } from '@/types/reputation/reputationGrant'

type ParseReputationGrantsOptions = {
  knownReputationIds?: ReadonlySet<string>
  /** Used in validation error messages (e.g. monster "monkey"). */
  sourceLabel: string
  fieldName: string
}

function isReputationGrant(value: unknown): value is ReputationGrant {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const grant = value as Record<string, unknown>
  return (
    typeof grant.reputationId === 'string' &&
    grant.reputationId.length > 0 &&
    typeof grant.amount === 'number' &&
    Number.isFinite(grant.amount) &&
    grant.amount !== 0
  )
}

export function parseReputationGrants(
  value: unknown,
  options: ParseReputationGrantsOptions,
): ReputationGrant[] | undefined {
  if (value === undefined) {
    return undefined
  }

  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(
      `${options.sourceLabel} ${options.fieldName} must be a non-empty array when present.`,
    )
  }

  if (!value.every(isReputationGrant)) {
    throw new Error(
      `${options.sourceLabel} ${options.fieldName} entries require reputationId and non-zero amount.`,
    )
  }

  const grants = value as ReputationGrant[]

  if (options.knownReputationIds) {
    for (const grant of grants) {
      if (!options.knownReputationIds.has(grant.reputationId)) {
        throw new Error(
          `${options.sourceLabel} ${options.fieldName} references unknown reputation id "${grant.reputationId}".`,
        )
      }
    }
  }

  return grants
}
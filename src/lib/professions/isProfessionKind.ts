import type { ProfessionKind } from '@/types/professions/professionKind'

const professionKinds: ReadonlySet<string> = new Set<ProfessionKind>(['gather', 'craft'])

export function isProfessionKind(value: unknown): value is ProfessionKind {
  return typeof value === 'string' && professionKinds.has(value)
}

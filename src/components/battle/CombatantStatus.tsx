import { CharacterHpBar } from '@/components/character/CharacterHpBar'

type CombatantStatusProps = {
  name: string
  hp: number
  totalHp: number
  detail?: string
}

export function CombatantStatus({ name, hp, totalHp, detail }: CombatantStatusProps) {
  return (
    <div className="flex flex-col gap-2 rounded-sm border border-stone-700/70 bg-stone-950/40 px-4 py-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-serif text-xl text-amber-50">{name}</h2>
        {detail ? <span className="text-sm text-stone-400">{detail}</span> : null}
      </div>
      <CharacterHpBar hp={hp} totalHp={totalHp} />
    </div>
  )
}

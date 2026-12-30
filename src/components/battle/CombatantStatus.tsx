import type { ReactNode } from 'react'
import { CharacterExpBar } from '@/components/character/CharacterExpBar'
import { CharacterHpBar } from '@/components/character/CharacterHpBar'
import { CharacterResourceBar } from '@/components/character/CharacterResourceBar'
import type { CombatFloatingTextItem } from '@/types/battle/combatFloatingText'

type CombatantStatusProps = {
  name: string
  portraitUrl?: string
  hp: number
  totalHp: number
  detail?: string
  floatingTexts?: CombatFloatingTextItem[]
  exp?: {
    level: number
    exp: number
    expToLevel: number
    atMaxLevel?: boolean
  }
  resource?: {
    label: string
    resource: number
    totalResource: number
    barColor: string
  }
  children?: ReactNode
}

export function CombatantStatus({
  name,
  portraitUrl,
  hp,
  totalHp,
  detail,
  floatingTexts,
  exp,
  resource,
  children,
}: CombatantStatusProps) {
  return (
    <div className="flex flex-col gap-2 rounded-sm border border-stone-700/70 bg-stone-950/40 px-4 py-4">
      {portraitUrl ? (
        <div className="flex justify-center">
          <img
            src={portraitUrl}
            alt=""
            className="max-h-36 max-w-full object-contain sm:max-h-40"
            draggable={false}
          />
        </div>
      ) : null}
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-serif text-xl text-amber-50">{name}</h2>
        {detail ? <span className="text-sm text-stone-400">{detail}</span> : null}
      </div>
      <CharacterHpBar hp={hp} totalHp={totalHp} floatingTexts={floatingTexts} />
      {resource ? (
        <CharacterResourceBar
          label={resource.label}
          resource={resource.resource}
          totalResource={resource.totalResource}
          barColor={resource.barColor}
        />
      ) : null}
      {exp ? (
        <CharacterExpBar
          level={exp.level}
          exp={exp.exp}
          expToLevel={exp.expToLevel}
          atMaxLevel={exp.atMaxLevel}
        />
      ) : null}
      {children}
    </div>
  )
}


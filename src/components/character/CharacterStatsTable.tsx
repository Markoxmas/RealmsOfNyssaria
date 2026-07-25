import { getCharacterStatRows } from '@/lib/character/getCharacterStatRows'
import type { Character } from '@/types/character/character'

type CharacterStatsTableProps = {
  character: Character
}

export function CharacterStatsTable({ character }: CharacterStatsTableProps) {
  const rows = getCharacterStatRows(character)

  return (
    <div className="flex flex-col gap-2">
      <h2 className="font-serif text-lg text-amber-50">Stats</h2>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-stone-700/70 text-left text-stone-400">
            <th className="py-2 pr-4 font-medium">Stat</th>
            <th className="py-2 font-medium">Value</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-stone-800/80">
              <td className="py-2 pr-4 text-stone-400">{row.label}</td>
              <td className="py-2 text-stone-200 tabular-nums">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

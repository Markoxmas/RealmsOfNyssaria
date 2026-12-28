import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import {
  autoUseThresholdsSaved,
  maxAutoUseThresholdPercent,
  minAutoUseThresholdPercent,
  selectAutoUseHpThresholdPercent,
  selectAutoUseResourceThresholdPercent,
} from '@/features/settings/settingsSlice'
import { selectCharacter } from '@/features/character/characterSlice'
import { getGameClass } from '@/lib/character/getGameClass'
import { parseAutoUseThresholdPercentInput } from '@/lib/settings/parseAutoUseThresholdPercentInput'

const thresholdValidationMessage = `Enter a whole number from ${minAutoUseThresholdPercent} to ${maxAutoUseThresholdPercent}.`

const saveButtonClassName =
  'rounded-sm border border-amber-700/60 bg-amber-900/40 px-6 py-2 text-sm text-amber-50 transition-colors hover:bg-amber-800/50 disabled:cursor-not-allowed disabled:border-stone-700 disabled:bg-stone-900/40 disabled:text-stone-500'

export function SettingsPage() {
  const dispatch = useAppDispatch()
  const character = useAppSelector(selectCharacter)
  const savedHp = useAppSelector(selectAutoUseHpThresholdPercent)
  const savedResource = useAppSelector(selectAutoUseResourceThresholdPercent)
  const resourceName = getGameClass(character.classId).combatResource.name

  const [hpInput, setHpInput] = useState(() => String(savedHp))
  const [resourceInput, setResourceInput] = useState(() => String(savedResource))
  const [showValidation, setShowValidation] = useState(false)

  useEffect(() => {
    setHpInput(String(savedHp))
    setResourceInput(String(savedResource))
    setShowValidation(false)
  }, [savedHp, savedResource])

  const parsedHp = parseAutoUseThresholdPercentInput(hpInput)
  const parsedResource = parseAutoUseThresholdPercentInput(resourceInput)
  const inputsValid = parsedHp !== null && parsedResource !== null
  const hasChanges =
    parsedHp !== savedHp || parsedResource !== savedResource

  function handleSave() {
    setShowValidation(true)
    if (!inputsValid || parsedHp === null || parsedResource === null) {
      return
    }

    dispatch(
      autoUseThresholdsSaved({
        autoUseHpThresholdPercent: parsedHp,
        autoUseResourceThresholdPercent: parsedResource,
      }),
    )
    setShowValidation(false)
  }

  return (
    <section className="mx-auto flex w-full max-w-lg flex-col gap-6">
      <div>
        <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">Settings</h1>
        <p className="mt-1 text-sm text-stone-400">
          Battle auto-use rules for consumables on your Skills loadout.
        </p>
      </div>

      <div className="flex flex-col gap-5 rounded-sm border border-stone-700/70 bg-stone-950/40 px-4 py-4">
        <ThresholdField
          id="auto-use-hp"
          label="Use food when HP is below"
          suffix="%"
          value={hpInput}
          onChange={setHpInput}
          error={showValidation && parsedHp === null ? thresholdValidationMessage : undefined}
        />
        <ThresholdField
          id="auto-use-resource"
          label={`Use potions when ${resourceName} is below`}
          suffix="%"
          value={resourceInput}
          onChange={setResourceInput}
          error={
            showValidation && parsedResource === null ? thresholdValidationMessage : undefined
          }
        />
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          className={saveButtonClassName}
          disabled={!hasChanges}
          onClick={handleSave}
        >
          Save
        </button>
      </div>
    </section>
  )
}

type ThresholdFieldProps = {
  id: string
  label: string
  suffix: string
  value: string
  onChange: (value: string) => void
  error?: string
}

function ThresholdField({ id, label, suffix, value, onChange, error }: ThresholdFieldProps) {
  return (
    <label htmlFor={id} className="flex flex-col gap-2 text-sm text-stone-300">
      <span>{label}</span>
      <div className="flex items-center gap-2">
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error !== undefined}
          className="w-24 rounded-sm border border-stone-600/80 bg-stone-900 px-2 py-1.5 text-amber-50 tabular-nums aria-invalid:border-red-700/80"
        />
        <span className="text-stone-500">{suffix}</span>
      </div>
      {error !== undefined ? (
        <span className="text-xs text-red-400/90">{error}</span>
      ) : null}
    </label>
  )
}
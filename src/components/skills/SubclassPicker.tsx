import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { subclassChosen } from '@/features/character/subclassChosen'
import { selectCharacter } from '@/features/character/characterSlice'
import { getSubclassesForClass } from '@/lib/character/getSubclassesForClass'

export function SubclassPicker() {
  const dispatch = useAppDispatch()
  const classId = useAppSelector((state) => selectCharacter(state).classId)
  const subclasses = getSubclassesForClass(classId)

  return (
    <section aria-label="Choose subclass" className="flex flex-col gap-4">
      <div>
        <h2 className="font-serif text-lg text-amber-50">Choose your subclass</h2>
        <p className="mt-1 text-sm text-stone-400">
          Your subclass decides which skill tree you use. This choice cannot be changed yet.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {subclasses.map((subclass) => (
          <button
            key={subclass.id}
            type="button"
            onClick={() => {
              dispatch(subclassChosen(subclass.id))
            }}
            className="rounded-sm border border-stone-700/70 bg-stone-900/50 px-4 py-3 text-left transition-colors hover:border-amber-700/70 hover:bg-stone-800/70"
          >
            <span className="block font-serif text-base text-amber-50">{subclass.name}</span>
            <span className="mt-1 block text-sm text-stone-400">{subclass.description}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

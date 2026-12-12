import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { ChooseUpgradeEquipmentModal } from '@/components/upgrade/ChooseUpgradeEquipmentModal'
import { UpgradeEquipmentDetails } from '@/components/upgrade/UpgradeEquipmentDetails'
import { UpgradeEquipmentPickerSlot } from '@/components/upgrade/UpgradeEquipmentPickerSlot'
import { UpgradeMaterialsPanel } from '@/components/upgrade/UpgradeMaterialsPanel'
import {
  selectUpgradeSelectedEquipmentEntry,
  selectUpgradeSelectedInventorySlotIndex,
  upgradeEquipmentSelectionChosen,
} from '@/features/upgrade/upgradeSlice'
import type { UpgradeExtractSelection } from '@/types/upgrade/upgradeExtractSelection'

export function UpgradePage() {
  const dispatch = useAppDispatch()
  const committedSlotIndex = useAppSelector(selectUpgradeSelectedInventorySlotIndex)
  const selectedEntry = useAppSelector(selectUpgradeSelectedEquipmentEntry)
  const [pickerOpen, setPickerOpen] = useState(false)
  const [extractSelection, setExtractSelection] = useState<UpgradeExtractSelection | null>(null)

  useEffect(() => {
    setExtractSelection(null)
  }, [selectedEntry?.inventorySlotIndex])

  function handleCancel() {
    setPickerOpen(false)
  }

  function handleChoose(inventorySlotIndex: number | null) {
    dispatch(upgradeEquipmentSelectionChosen({ inventorySlotIndex }))
    setPickerOpen(false)
  }

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-5">
      <div>
        <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">Upgrade</h1>
        <p className="mt-1 text-sm text-stone-400">Choose equipment to work on.</p>
      </div>

      <div className="flex flex-col items-center gap-3">
        <UpgradeEquipmentPickerSlot
          selectedEntry={selectedEntry}
          onOpenPicker={() => setPickerOpen(true)}
        />

        {selectedEntry ? (
          <UpgradeEquipmentDetails
            item={selectedEntry.item}
            extractSelection={extractSelection}
            onExtractSelectionChange={setExtractSelection}
          />
        ) : null}
      </div>

      {selectedEntry ? (
        <UpgradeMaterialsPanel
          equipmentEntry={selectedEntry}
          extractSelection={extractSelection}
          onExtractSelectionChange={setExtractSelection}
        />
      ) : null}

      {pickerOpen ? (
        <ChooseUpgradeEquipmentModal
          committedInventorySlotIndex={committedSlotIndex}
          onCancel={handleCancel}
          onChoose={handleChoose}
        />
      ) : null}
    </section>
  )
}
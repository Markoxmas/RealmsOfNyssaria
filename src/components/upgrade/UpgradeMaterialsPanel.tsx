import { useMemo, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { UpgradeMaterialCandidateCell } from '@/components/upgrade/UpgradeMaterialCandidateCell'
import { UpgradeMaterialTabBar } from '@/components/upgrade/UpgradeMaterialTabBar'
import { upgradeActionButtonClassName } from '@/components/upgrade/upgradeActionButtonClassName'
import { defaultItemsById } from '@/config/default/loaders/items'
import { selectInventorySlots } from '@/features/inventory/inventorySlice'
import { enchantUpgradeEquipment } from '@/features/upgrade/enchantUpgradeEquipment'
import { extractEnchantmentFromUpgradeEquipment } from '@/features/upgrade/extractEnchantmentFromUpgradeEquipment'
import { extractGemFromUpgradeEquipment } from '@/features/upgrade/extractGemFromUpgradeEquipment'
import { insertGemIntoUpgradeEquipment } from '@/features/upgrade/insertGemIntoUpgradeEquipment'
import { getEnchantmentInventoryEntries } from '@/lib/inventory/getEnchantmentInventoryEntries'
import { getGemInventoryEntries } from '@/lib/inventory/getGemInventoryEntries'
import { canExtractUpgradeSelection } from '@/lib/upgrade/canExtractUpgradeSelection'
import { canEnchantEquipmentWith } from '@/lib/upgrade/canEnchantEquipmentWith'
import { canInsertGemIntoEquipment } from '@/lib/upgrade/canInsertGemIntoEquipment'
import type { EquipmentInventoryEntry } from '@/types/inventory/equipmentInventoryEntry'
import type { UpgradeExtractSelection } from '@/types/upgrade/upgradeExtractSelection'
import type { UpgradeMaterialTabId } from '@/types/upgrade/upgradeMaterialTabId'

type UpgradeMaterialsPanelProps = {
  equipmentEntry: EquipmentInventoryEntry
  extractSelection: UpgradeExtractSelection | null
  onExtractSelectionChange: (selection: UpgradeExtractSelection | null) => void
}

export function UpgradeMaterialsPanel({
  equipmentEntry,
  extractSelection,
  onExtractSelectionChange,
}: UpgradeMaterialsPanelProps) {
  const dispatch = useAppDispatch()
  const slots = useAppSelector(selectInventorySlots)
  const [activeTab, setActiveTab] = useState<UpgradeMaterialTabId>('gems')
  const [selectedMaterialSlotIndex, setSelectedMaterialSlotIndex] = useState<number | null>(null)

  const equipmentSlot = slots[equipmentEntry.inventorySlotIndex]
  const baseItem = defaultItemsById[equipmentEntry.itemId]
  const baseEquipment = baseItem?.type === 'equipment' ? baseItem : null

  const gemEntries = useMemo(
    () => getGemInventoryEntries(slots, defaultItemsById),
    [slots],
  )
  const enchantmentEntries = useMemo(() => {
    if (!baseEquipment) {
      return []
    }

    return getEnchantmentInventoryEntries(slots, defaultItemsById, baseEquipment.subtype)
  }, [baseEquipment, slots])

  const selectedGemEntry =
    activeTab === 'gems' && selectedMaterialSlotIndex !== null
      ? gemEntries.find((entry) => entry.inventorySlotIndex === selectedMaterialSlotIndex)
      : undefined
  const selectedEnchantmentEntry =
    activeTab === 'enchantments' && selectedMaterialSlotIndex !== null
      ? enchantmentEntries.find(
          (entry) => entry.inventorySlotIndex === selectedMaterialSlotIndex,
        )
      : undefined

  const canInsert =
    baseEquipment !== null &&
    equipmentSlot !== null &&
    selectedGemEntry !== undefined &&
    canInsertGemIntoEquipment(baseEquipment, equipmentSlot.equipmentCustomization)

  const canEnchant =
    baseEquipment !== null &&
    equipmentSlot !== null &&
    selectedEnchantmentEntry !== undefined &&
    canEnchantEquipmentWith(
      baseEquipment,
      equipmentSlot.equipmentCustomization,
      selectedEnchantmentEntry.item,
    )

  const canExtract = canExtractUpgradeSelection(equipmentEntry.item, extractSelection)

  function handleTabChange(tabId: UpgradeMaterialTabId) {
    setActiveTab(tabId)
    setSelectedMaterialSlotIndex(null)
  }

  function handleToggleMaterial(inventorySlotIndex: number) {
    setSelectedMaterialSlotIndex((current) =>
      current === inventorySlotIndex ? null : inventorySlotIndex,
    )
  }

  function handleInsert() {
    if (!canInsert || !selectedGemEntry) {
      return
    }

    dispatch(
      insertGemIntoUpgradeEquipment({
        equipmentInventorySlotIndex: equipmentEntry.inventorySlotIndex,
        gemInventorySlotIndex: selectedGemEntry.inventorySlotIndex,
        gemId: selectedGemEntry.itemId,
      }),
    )
    setSelectedMaterialSlotIndex(null)
  }

  function handleEnchant() {
    if (!canEnchant || !selectedEnchantmentEntry) {
      return
    }

    dispatch(
      enchantUpgradeEquipment({
        equipmentInventorySlotIndex: equipmentEntry.inventorySlotIndex,
        enchantmentInventorySlotIndex: selectedEnchantmentEntry.inventorySlotIndex,
        enchantmentId: selectedEnchantmentEntry.itemId,
      }),
    )
    setSelectedMaterialSlotIndex(null)
  }

  function handleExtract() {
    if (!canExtract || extractSelection === null) {
      return
    }

    if (extractSelection.kind === 'gem') {
      dispatch(
        extractGemFromUpgradeEquipment({
          equipmentInventorySlotIndex: equipmentEntry.inventorySlotIndex,
          gemSlotIndex: extractSelection.gemSlotIndex,
        }),
      )
    } else {
      dispatch(extractEnchantmentFromUpgradeEquipment(equipmentEntry.inventorySlotIndex))
    }

    onExtractSelectionChange(null)
  }

  const activeEntries = activeTab === 'gems' ? gemEntries : enchantmentEntries
  const emptyMessage =
    activeTab === 'gems'
      ? 'No gems in inventory.'
      : 'No compatible enchantments in inventory.'

  return (
    <div className="flex flex-col gap-4">
      <button
        type="button"
        onClick={handleExtract}
        disabled={!canExtract}
        className={`self-center ${upgradeActionButtonClassName(canExtract)}`}
      >
        Extract
      </button>

      <UpgradeMaterialTabBar activeTab={activeTab} onTabChange={handleTabChange} />

      <div className="flex flex-wrap gap-3">
        {activeEntries.length > 0 ? (
          activeEntries.map((entry) => (
            <UpgradeMaterialCandidateCell
              key={entry.inventorySlotIndex}
              item={entry.item}
              amount={entry.amount}
              selected={selectedMaterialSlotIndex === entry.inventorySlotIndex}
              onToggle={() => handleToggleMaterial(entry.inventorySlotIndex)}
            />
          ))
        ) : (
          <p className="text-sm text-stone-400">{emptyMessage}</p>
        )}
      </div>

      {activeTab === 'gems' ? (
        <button
          type="button"
          onClick={handleInsert}
          disabled={!canInsert}
          className={`self-start ${upgradeActionButtonClassName(canInsert)}`}
        >
          Insert
        </button>
      ) : (
        <button
          type="button"
          onClick={handleEnchant}
          disabled={!canEnchant}
          className={`self-start ${upgradeActionButtonClassName(canEnchant)}`}
        >
          Enchant
        </button>
      )}
    </div>
  )
}
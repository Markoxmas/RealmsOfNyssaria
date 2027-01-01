import { useEffect, useMemo, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { defaultItemsById } from '@/config/default/loaders/items'
import { UpgradeMaterialCandidateCell } from '@/components/upgrade/UpgradeMaterialCandidateCell'
import { UpgradeMaterialTabBar } from '@/components/upgrade/UpgradeMaterialTabBar'
import { upgradeActionButtonClassName } from '@/components/upgrade/upgradeActionButtonClassName'
import { selectInventorySlots } from '@/features/inventory/inventorySlice'
import { enchantUpgradeEquipment } from '@/features/upgrade/enchantUpgradeEquipment'
import { extractEnchantmentFromUpgradeEquipment } from '@/features/upgrade/extractEnchantmentFromUpgradeEquipment'
import { extractGemFromUpgradeEquipment } from '@/features/upgrade/extractGemFromUpgradeEquipment'
import { fuseUpgradeEquipment } from '@/features/upgrade/fuseUpgradeEquipment'
import { insertGemIntoUpgradeEquipment } from '@/features/upgrade/insertGemIntoUpgradeEquipment'
import { getEnchantmentInventoryEntries } from '@/lib/inventory/getEnchantmentInventoryEntries'
import { getFuseDonorInventoryEntries } from '@/lib/inventory/getFuseDonorInventoryEntries'
import { getGemInventoryEntries } from '@/lib/inventory/getGemInventoryEntries'
import { canExtractUpgradeSelection } from '@/lib/upgrade/canExtractUpgradeSelection'
import { canEnchantEquipmentWith } from '@/lib/upgrade/canEnchantEquipmentWith'
import { canInsertGemIntoEquipment } from '@/lib/upgrade/canInsertGemIntoEquipment'
import { getEquipmentFusionCap } from '@/lib/upgrade/getEquipmentFusionCap'
import type { UpgradeEquipmentEntry } from '@/types/upgrade/upgradeEquipmentEntry'
import type { UpgradeExtractSelection } from '@/types/upgrade/upgradeExtractSelection'
import type { UpgradeMaterialTabId } from '@/types/upgrade/upgradeMaterialTabId'

type UpgradeMaterialsPanelProps = {
  equipmentEntry: UpgradeEquipmentEntry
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

  const equipmentItem = equipmentEntry.item
  const fusionCap = getEquipmentFusionCap(equipmentItem.id, defaultItemsById)
  const fusionAvailable = fusionCap !== undefined

  const gemEntries = useMemo(() => getGemInventoryEntries(slots), [slots])
  const enchantmentEntries = useMemo(
    () => getEnchantmentInventoryEntries(slots, equipmentItem.subtype),
    [equipmentItem.subtype, slots],
  )
  const fuseDonorEntries = useMemo(
    () =>
      fusionAvailable
        ? getFuseDonorInventoryEntries(
            slots,
            equipmentItem,
            equipmentEntry.location,
            defaultItemsById,
          )
        : [],
    [equipmentEntry.location, equipmentItem, fusionAvailable, slots],
  )

  useEffect(() => {
    if (!fusionAvailable && activeTab === 'fuse') {
      setActiveTab('gems')
    }
  }, [activeTab, fusionAvailable])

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
  const selectedFuseDonorEntry =
    activeTab === 'fuse' && selectedMaterialSlotIndex !== null
      ? fuseDonorEntries.find((entry) => entry.inventorySlotIndex === selectedMaterialSlotIndex)
      : undefined

  const canInsert =
    selectedGemEntry !== undefined && canInsertGemIntoEquipment(equipmentItem)

  const canEnchant =
    selectedEnchantmentEntry !== undefined &&
    canEnchantEquipmentWith(equipmentItem, selectedEnchantmentEntry.item)

  const canFuse = selectedFuseDonorEntry !== undefined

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
        location: equipmentEntry.location,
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
        location: equipmentEntry.location,
        enchantmentInventorySlotIndex: selectedEnchantmentEntry.inventorySlotIndex,
        enchantmentId: selectedEnchantmentEntry.itemId,
      }),
    )
    setSelectedMaterialSlotIndex(null)
  }

  function handleFuse() {
    if (!canFuse || !selectedFuseDonorEntry) {
      return
    }

    dispatch(
      fuseUpgradeEquipment({
        location: equipmentEntry.location,
        donorInventorySlotIndex: selectedFuseDonorEntry.inventorySlotIndex,
        donorItemId: selectedFuseDonorEntry.itemId,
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
          location: equipmentEntry.location,
          gemSlotIndex: extractSelection.gemSlotIndex,
        }),
      )
    } else {
      dispatch(extractEnchantmentFromUpgradeEquipment(equipmentEntry.location))
    }

    onExtractSelectionChange(null)
  }

  const activeEntries =
    activeTab === 'gems'
      ? gemEntries
      : activeTab === 'enchantments'
        ? enchantmentEntries
        : fuseDonorEntries
  const emptyMessage =
    activeTab === 'gems'
      ? 'No gems in inventory.'
      : activeTab === 'enchantments'
        ? 'No compatible enchantments in inventory.'
        : 'There are no items to fuse.'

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

      <UpgradeMaterialTabBar
        activeTab={activeTab}
        fusionAvailable={fusionAvailable}
        onTabChange={handleTabChange}
      />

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
      ) : null}

      {activeTab === 'enchantments' ? (
        <button
          type="button"
          onClick={handleEnchant}
          disabled={!canEnchant}
          className={`self-start ${upgradeActionButtonClassName(canEnchant)}`}
        >
          Enchant
        </button>
      ) : null}

      {activeTab === 'fuse' ? (
        <button
          type="button"
          onClick={handleFuse}
          disabled={!canFuse}
          className={`self-start ${upgradeActionButtonClassName(canFuse)}`}
        >
          Fuse
        </button>
      ) : null}
    </div>
  )
}
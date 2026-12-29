import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { InventoryGoldDisplay } from '@/components/inventory/InventoryGoldDisplay'
import { ShopBuyButton } from '@/components/shops/ShopBuyButton'
import { ShopForceRefreshButton } from '@/components/shops/ShopForceRefreshButton'
import { ShopSlotGrid } from '@/components/shops/ShopSlotGrid'
import { defaultMapPartTilesById } from '@/config/default/loaders/map'
import { defaultShopsById } from '@/config/default/loaders/shops'
import { selectInventoryGold } from '@/features/inventory/inventorySlice'
import { shopForceRefreshed } from '@/features/shops/shopForceRefreshed'
import { shopItemBought } from '@/features/shops/shopItemBought'
import { shopOpened } from '@/features/shops/shopOpened'
import { selectShopInstanceById } from '@/features/shops/shopsSlice'
import { createShopInstanceId } from '@/lib/shops/createShopInstanceId'
import { getMerchantPortraitUrl } from '@/lib/shops/getMerchantPortraitUrl'
import { getShopSlotAmount } from '@/lib/shops/getShopSlotAmount'
import { getShopSlotGoldCost } from '@/lib/shops/getShopSlotGoldCost'

export function ShopPage() {
  const dispatch = useAppDispatch()
  const { partId, row: rowParam, col: colParam } = useParams()
  const row = Number(rowParam)
  const col = Number(colParam)
  const [selectedSlotIndex, setSelectedSlotIndex] = useState<number | null>(null)

  const tiles = partId ? (defaultMapPartTilesById[partId] ?? []) : []
  const tile = tiles.find(
    (candidate) => candidate.row === row && candidate.col === col && candidate.place,
  )
  const shop = tile?.shop ? defaultShopsById[tile.shop] : undefined
  const instanceId =
    partId && Number.isInteger(row) && Number.isInteger(col)
      ? createShopInstanceId(partId, row, col)
      : ''
  const instance = useAppSelector(selectShopInstanceById(instanceId))
  const playerGold = useAppSelector(selectInventoryGold)

  useEffect(() => {
    if (!shop || instanceId.length === 0) {
      return
    }

    dispatch(shopOpened({ instanceId, shopId: shop.id }))
  }, [dispatch, instanceId, shop])

  if (!partId || !Number.isInteger(row) || !Number.isInteger(col) || !tile?.place || !shop) {
    return <Navigate to="/map" replace />
  }

  const placePath = `/map/${partId}/place/${row}/${col}`
  const goldCosts =
    instance?.slots.map((stock, index) => getShopSlotGoldCost(shop, index, stock.itemId)) ?? []
  const amounts =
    instance?.slots.map((stock, index) => getShopSlotAmount(shop, index, stock.itemId)) ?? []
  const selectedStock =
    selectedSlotIndex !== null ? instance?.slots[selectedSlotIndex] : undefined
  const canBuy = selectedStock !== undefined && selectedStock.bought === false

  return (
    <section className="mx-auto flex w-full max-w-xl flex-col gap-5">
      <div>
        <Link
          to={placePath}
          className="text-sm text-stone-400 transition-colors hover:text-amber-100"
        >
          ← Back to {tile.place}
        </Link>
        <h1 className="mt-3 font-serif text-2xl text-amber-50 md:text-3xl">{shop.merchantName}</h1>
        <p className="mt-1 text-sm text-stone-400">
          Shop at {tile.place} · refreshes {shop.refresh}
          {instance ? ` · last stock ${instance.lastRefreshedOn}` : ''}
        </p>
      </div>

      <div className="flex justify-center rounded-sm border border-stone-700/70 bg-stone-950/40 px-4 py-4">
        <img
          src={getMerchantPortraitUrl(shop.image)}
          alt=""
          className="max-h-40 max-w-full object-contain sm:max-h-48"
          draggable={false}
        />
      </div>

      {instance ? (
        <ShopSlotGrid
          columns={shop.slotGrid[1]}
          slots={instance.slots}
          goldCosts={goldCosts}
          amounts={amounts}
          playerGold={playerGold}
          selectedSlotIndex={selectedSlotIndex}
          onSelectSlot={setSelectedSlotIndex}
        />
      ) : (
        <p className="text-sm text-stone-500">Loading shop stock…</p>
      )}

      <InventoryGoldDisplay gold={playerGold} />

      <ShopBuyButton
        disabled={!canBuy}
        onBuy={() => {
          if (selectedSlotIndex === null) {
            return
          }

          dispatch(
            shopItemBought({
              instanceId,
              shopId: shop.id,
              slotIndex: selectedSlotIndex,
            }),
          )
        }}
      />

      <ShopForceRefreshButton
        onRefresh={() => {
          dispatch(shopForceRefreshed({ instanceId, shopId: shop.id }))
          setSelectedSlotIndex(null)
        }}
      />
    </section>
  )
}

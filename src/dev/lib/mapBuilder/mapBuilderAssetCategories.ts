export type MapBuilderAssetCategoryId =
  | 'path'
  | 'mountains'
  | 'grass'
  | 'desert'
  | 'water'
  | 'objectBlock'
  | 'objectPassable'

type MapBuilderAssetCategory = {
  id: MapBuilderAssetCategoryId
  label: string
  assets: readonly string[]
}

export const mapBuilderAssetCategories: readonly MapBuilderAssetCategory[] = [
  {
    id: 'path',
    label: 'Path',
    assets: [
      'arrowCorner',
      'arrowCornerSquare',
      'arrowCrossing',
      'arrowEnd',
      'arrowSplit',
      'arrowStraight',
      'pathCorner',
      'pathCrossing',
      'pathEnd',
      'pathSplit',
      'pathStraight',
    ],
  },
  {
    id: 'mountains',
    label: 'Mountains',
    assets: [
      'rocks',
      'rocksA',
      'rocksB',
      'rocksMountain',
      'rocksTall',
    ],
  },
  {
    id: 'grass',
    label: 'Grass',
    assets: [
      'bush',
      'graveyard',
      'treePine',
      'treePines',
      'treePinesSmall',
      'treePineTallLarge',
    ],
  },
  {
    id: 'desert',
    label: 'Desert',
    assets: ['cactus', 'cactusLarge', 'palm', 'palmLarge'],
  },
  {
    id: 'water',
    label: 'Water',
    assets: ['lake', 'lakeRound', 'textureWater'],
  },
  {
    id: 'objectBlock',
    label: 'Object (block)',
    assets: [
      'castle',
      'castleTall',
      'church',
      'churchLarge',
      'dock',
      'fence',
      'gate',
      'house',
      'houseChimney',
      'houseSmall',
      'houseTall',
      'houseViking',
      'lighthouse',
      'mill',
      'mine',
      'pyramid',
      'ruins',
      'skull',
      'stable',
      'tent',
      'tipi',
      'tower',
      'towerLow',
      'towerTall',
      'towerWatch',
      'vulcano',
      'wall',
      'watchtower',
      'waterWheel',
    ],
  },
  {
    id: 'objectPassable',
    label: 'Object (passable)',
    assets: ['campfire', 'ship'],
  },
] as const satisfies readonly MapBuilderAssetCategory[]

export type MapBuilderAssetName =
  (typeof mapBuilderAssetCategories)[number]['assets'][number]

export const mapBuilderAssetNames: MapBuilderAssetName[] =
  mapBuilderAssetCategories.flatMap((category) => [...category.assets])
export type BattleSimulationStep =
  | { kind: 'consumable'; at: number }
  | { kind: 'character'; at: number }
  | { kind: 'monster'; at: number }
  | { kind: 'dotTick'; at: number; dotIndex: number }

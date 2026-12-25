export type BattleSimulationStep =
  | { kind: 'character'; at: number }
  | { kind: 'monster'; at: number }
  | { kind: 'dotTick'; at: number; dotIndex: number }

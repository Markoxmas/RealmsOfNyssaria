# 131 — Dark Mage row 2 parents after Arcane Bolt root

**Commit:** `5b4169e` · 2026-12-31 · *Fix Dark Mage row-2 skill tree parents for Arcane Bolt root.*

## What was done

- **`skillTrees.yaml`** — **Venom Cut** and **Critical Power** now require **`warrior-arcane-bolt`** (matching **Crushing Blow** and the Arcane Bolt root swap).
- **Tests** — Connector arrows and `learnSkillTreeNode` cases use empty skill-tree preload where the mage starter preset would mask prerequisites.
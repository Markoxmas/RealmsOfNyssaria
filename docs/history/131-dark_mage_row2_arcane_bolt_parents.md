# 131 — Dark Mage row 2 parents after Arcane Bolt root

**Commit:** · 2026-12-31 · *Point row-2 skill tree nodes at Arcane Bolt, not Crushing Blow.*

## What was done

- **`skillTrees.yaml`** — **Venom Cut** and **Critical Power** now require **`warrior-arcane-bolt`** (matching **Crushing Blow** and the Arcane Bolt root swap).
- **Tests** — Connector arrows and `learnSkillTreeNode` cases use empty skill-tree preload where the mage starter preset would mask prerequisites.
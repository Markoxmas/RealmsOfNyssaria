# 111 — Subclass skill trees

**Commit:** `a2f7ed0` · Mon Dec 28, 2026 · *Add class subclasses, subclass skill trees, and a Skills page picker.*

## What was done

- **`classes.yaml`** — Each class lists two subclasses: Warrior → Protector / Berserker, Mage → Dark Mage / Elemental Mage, Ranger → Bowmaster / Knifer.
- **Character** — Starts with no subclass. Choosing one on the Skills page stores `subclassId` and cannot be changed yet. The character sheet shows the subclass name.
- **Skill trees** — Trees are keyed by `classId` + `subclassId`. Dark Mage keeps the existing testing tree. The other subclasses have four example skills and a small tree.
- **Validation** — Class parser requires unique subclass ids; skill-tree parser requires a subclass that belongs to the tree’s class. Equipment stays restricted by class.

## Outcome

A mage opens Skills, picks Dark Mage or Elemental Mage, and spends points on that subclass tree. The character sheet shows the chosen subclass.

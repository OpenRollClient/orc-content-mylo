import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "147",
  name: {
    en: "Dragon Oriental",
    es: "Dragon Oriental",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "royal",
  cost: 6,
  force: 6,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block", "modify-force"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockUnblockable"],
    forceModifiers: [
      { condition: "own-lineage", amount: 1, lineage: "dragon", flags: ["GrantsAttackOnEntry"] },
    ],
  },
  source: {
    legacyId: "dragon_oriental_el_reto",
    catalogueName: "DRAGON ORIENTAL",
  },
} satisfies IMyloLocalCardEntry;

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
  abilityFamilies: ["attack-or-block"],
  abilityNotes: ["This defender may intercept an unblockable attacker."],
  rules: {
    combatFlags: ["CanBlockUnblockable"],
  },
  source: {
    legacyId: "dragon_oriental_el_reto",
    catalogueName: "DRAGON ORIENTAL",
  },
} satisfies IMyloLocalCardEntry;

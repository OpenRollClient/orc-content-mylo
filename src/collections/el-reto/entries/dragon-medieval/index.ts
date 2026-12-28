import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "055",
  name: {
    en: "Dragon Medieval",
    es: "Dragon Medieval",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "royal",
  cost: 8,
  force: 6,
  printedKeywords: ["Unblockable"],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
  source: {
    legacyId: "dragon_medieval_el_reto",
    catalogueName: "DRAGON MEDIEVAL",
  },
} satisfies IMyloLocalCardEntry;

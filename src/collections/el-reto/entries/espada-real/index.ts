import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "002",
  name: {
    en: "Espada Real",
    es: "Espada Real",
  },
  kind: "gold",
  lineage: "none",
  rarity: "gold",
  cost: 0,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: ["modify-force", "protection", "uniqueness"],
  abilityNotes: [],
  rules: {
    flags: ["ActiveGold", "Unique"],
    forceModifiers: [
      { condition: "all-own-allies", amount: 1, lineage: "none" },
    ],
    auras: [
      {
        side: "own",
        selfOnly: 1,
        cannotBeDestroyedBy: { side: "opposing", kindFlags: ["Ally"] },
      },
    ],
  },
  source: {
    legacyId: "espada_real_el_reto",
    catalogueName: "ESPADA REAL",
  },
} satisfies IMyloLocalCardEntry;

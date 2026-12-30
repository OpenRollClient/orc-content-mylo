import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "048",
  name: {
    en: "Manuk",
    es: "Manuk",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 2,
  force: 4,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [{ kind: "increase-own-force", amount: -1, duration: "turn" }],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [{ kind: "increase-own-force", amount: 1, duration: "turn" }],
    },
  ],
  source: {
    legacyId: "manuk_el_reto",
    catalogueName: "MANUK",
  },
} satisfies IMyloLocalCardEntry;

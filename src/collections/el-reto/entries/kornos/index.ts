import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "049",
  name: {
    en: "Kornos",
    es: "Kornos",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [],
  rules: {
    combat: {
      requireBlocker: {
        lineage: "knight",
      },
    },
  },
  source: {
    legacyId: "kornos_el_reto",
    catalogueName: "KORNOS",
  },
} satisfies IMyloLocalCardEntry;

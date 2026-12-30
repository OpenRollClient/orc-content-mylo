import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "054",
  name: {
    en: "Bunyip",
    es: "Bunyip",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: 4,
  printedKeywords: [],
  abilityFamilies: ["destroy", "resource-cost"],
  abilityNotes: [],
  rules: {
    combat: {
      playCost: {
        kind: "destroy",
        maxTargetForce: null,
        amount: 1,
        asCost: 1,
        target: {
          side: "own",
          area: "single",
          lineage: "none",
          kindFlags: ["Ally"],
          flags: ["ExcludeSelf"],
        },
      },
    },
  },
  source: {
    legacyId: "bunyip_el_reto",
    catalogueName: "BUNYIP",
  },
} satisfies IMyloLocalCardEntry;

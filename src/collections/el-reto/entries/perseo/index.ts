import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "036",
  name: {
    en: "Perseo",
    es: "Perseo",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["cancel-or-suppress", "attack-or-block"],
  abilityNotes: [],
  rules: { combat: { requireBlocker: { lineage: "knight" } } },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally", "Totem"],
            zones: ["AllPlay"],
          },
          duration: "permanent",
        },
      ],
    },
  ],
  source: {
    legacyId: "perseo_el_reto",
    catalogueName: "PERSEO",
  },
} satisfies IMyloLocalCardEntry;

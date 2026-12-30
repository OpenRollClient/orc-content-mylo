import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "134",
  name: {
    en: "Apolo",
    es: "Apolo",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["cancel-or-suppress"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          select: 1,
          allCopies: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Ally", "Weapon", "Totem", "Gold"],
            zones: ["AllPlay"],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "apolo_el_reto",
    catalogueName: "APOLO",
  },
} satisfies IMyloLocalCardEntry;

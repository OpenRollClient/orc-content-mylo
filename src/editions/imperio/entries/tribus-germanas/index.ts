import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "056",
  name: {
    en: "Tribus Germanas",
    es: "Tribus Germanas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Los Aliados que controles ganan 2 a la fuerza hasta el final del turno.",
  flavorText:
    "Valientes hombres viven mas allá de las nieves, su forma de vida es dura, pero digna.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 8849,
    torSlug: "tribus_germanas",
    catalogueName: "tribus germanas",
  },
} satisfies IMyloCardEntry;

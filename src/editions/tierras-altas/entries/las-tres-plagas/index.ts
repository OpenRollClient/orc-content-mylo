import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "310",
  name: {
    en: "Las Tres Plagas",
    es: "Las Tres Plagas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Juega Las Tres Plagas y destruye 2 de tus Aliados para desterrar un Aliado oponente.",
  flavorText:
    "¿Creías que estabas a salvo por actuar como héroe?. No querido hermano, tu reino se pudrirá bajo mi poder.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
      ],
      activationCosts: [
        {
          kind: "destroy-own",
          amount: 2,
          kindFlags: ["Ally"],
        },
      ],
    },
  ],
  source: {
    recordId: 9167,
    torSlug: "las_tres_plagas",
    catalogueName: "las tres plagas",
  },
} satisfies IMyloCardEntry;

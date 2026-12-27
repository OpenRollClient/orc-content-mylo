import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "206",
  name: {
    en: "Serpientes Negras",
    es: "Serpientes Negras",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Todos los Aliados de raza Defensor oponente pierden 1 a la fuerza.",
  flavorText:
    "Infectan Irlanda con su corrupción. ¿Quién podrá fibrarla de su influencia maligna?.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: -1,
          target: {
            side: "opposing",
            area: "all",
            lineage: "defender",
            flags: [],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 9063,
    torSlug: "serpientes_negras",
    catalogueName: "serpientes negras",
  },
} satisfies IMyloCardEntry;

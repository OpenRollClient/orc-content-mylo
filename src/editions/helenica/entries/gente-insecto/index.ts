import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "204",
  name: {
    en: "Gente Insecto",
    es: "Gente Insecto",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, juega Gente Insecto para destruir uno de tus Aliados en juego de fuerza 3 o superior y luego robar dos cartas.",
  flavorText:
    "Para algunos son animales, para otros, una cultura perdida, anterior a los dioses.",
  rules: {
    flags: ["VigilOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            minForce: 3,
          },
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
    },
  ],
  source: {
    recordId: 1716,
    torSlug: "gente-insecto",
    catalogueName: "gente insecto",
  },
} satisfies IMyloCardEntry;

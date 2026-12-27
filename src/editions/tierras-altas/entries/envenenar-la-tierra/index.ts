import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "263",
  name: {
    en: "Envenenar la Tierra",
    es: "Envenenar la Tierra",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si tienes uno o más Aliados de Raza Sombra en juego, destierra hasta 2 Tótem oponentes.",
  flavorText:
    "La serpiente negra mata con su ponzoña todo aquello que alguna vez pudo crecer en esta tierra marchita.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Totem"],
            zones: ["Support"],
          },
          optional: 1,
          maxCount: 2,
        },
      ],
      condition: {
        kind: "min-own-lineage-in-play",
        lineage: "shadow",
        count: 1,
      },
    },
  ],
  source: {
    recordId: 9120,
    torSlug: "envenenar_la_tierra",
    catalogueName: "envenenar la tierra",
  },
} satisfies IMyloCardEntry;

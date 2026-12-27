import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "216",
  name: {
    en: "Altar de Cronos",
    es: "Altar de Cronos",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Altar de Cronos esté en juego, en tu Fase de Vigilia puedes pagar 2 de oro para subir a la mano un Aliado de raza Olímpico.",
  flavorText:
    "Nadie recuerda ya al padre de los dioses, ni siquiera sus propios hijos.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "olympian",
            flags: [],
          },
          fromZones: ["Defense", "Attack"],
          toZone: "hand",
        },
      ],
      usesPerTurn: 10,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1728,
    torSlug: "altar-de-cronos",
    catalogueName: "altar de cronos",
  },
} satisfies IMyloCardEntry;

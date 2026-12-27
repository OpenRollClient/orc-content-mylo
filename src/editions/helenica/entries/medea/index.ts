import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "152",
  name: {
    en: "Medea",
    es: "Medea",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Medea entra en juego, todos los Aliados de raza Olímpico pierden 1 a la fuerza hasta el final del turno.",
  flavorText:
    "Su ira será mayor que la de los dioses, su fuerza castigará a los que odia, así como a los que ama.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: -1,
          target: {
            side: "any",
            area: "all",
            lineage: "olympian",
            flags: [],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 1664,
    torSlug: "medea",
    catalogueName: "medea",
  },
} satisfies IMyloCardEntry;

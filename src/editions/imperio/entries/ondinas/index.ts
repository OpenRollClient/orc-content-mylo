import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "024",
  name: {
    en: "Ondinas",
    es: "Ondinas",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Durante el turno que Ondinas entra en juego, todos los Aliados en juego son de Raza Olímpico.",
  flavorText:
    "Las inocentes hijas de las aguas, cristalinas y puras, desde el comienzo de la creación.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "change-kind-or-lineage",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          newLineage: "olympian",
        },
      ],
    },
  ],
  source: {
    recordId: 8817,
    torSlug: "ondinas",
    catalogueName: "ondinas",
  },
} satisfies IMyloCardEntry;

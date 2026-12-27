import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "014",
  name: {
    en: "Venus",
    es: "Venus",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes ver las tres cartas superiores del Mazo Castillo oponente y devolverlas en el orden que quieras.",
  flavorText: "Guía mis pasos, yo seguiré el ritmo de tu bello corazón.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "look-and-reorder",
          amount: 3,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
            zones: ["Castle"],
          },
          fromZones: ["Castle"],
          placement: "castle-top",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 8807,
    torSlug: "venus",
    catalogueName: "venus",
  },
} satisfies IMyloCardEntry;

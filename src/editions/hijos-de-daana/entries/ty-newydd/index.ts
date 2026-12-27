import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "072",
  name: {
    en: "Ty Newydd",
    es: "Ty Newydd",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes ver las 3 cartas superiores de tu Mazo Castillo y devolverlas en el orden que quieras.",
  flavorText:
    "En este lugar los guerreros conocerán su destino y los druidas manejarán el mañana.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "look-and-reorder",
          amount: 3,
          target: {
            side: "own",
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
    },
  ],
  source: {
    recordId: 8929,
    torSlug: "ty_newydd",
    catalogueName: "ty newydd",
  },
} satisfies IMyloCardEntry;

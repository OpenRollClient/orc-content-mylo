import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "238",
  name: {
    en: "Arianrhod",
    es: "Arianrhod",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Arianrhod entra en juego, puedes tomar tantas cartas de la parte superior de tu Mazo Castillo como cartas tengas en juego, y devolverlas en el orden que quieras.",
  flavorText:
    "La luna gira y el destino de los hombres se vuelve endeble; sólo nuestra señora lunar sabe que vendrá el día de mañana.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "look-and-reorder",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
            zones: ["Castle"],
          },
          fromZones: ["Castle"],
          placement: "castle-top",
          dynamicAmount: "own-zone-card-count",
          dynamicZones: ["AllPlay"],
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 9095,
    torSlug: "arianrhod",
    catalogueName: "arianrhod",
  },
} satisfies IMyloCardEntry;

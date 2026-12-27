import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "117",
  name: {
    en: "Antropofagos",
    es: "Antropofagos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Un Aliado oponente en juego pasa a tu Línea de Defensa y al final del turno debe ser destruido.",
  flavorText:
    "Hijos del destino, se alimentan como animales, depredando a aquellos desafortunados que caen en sus redes.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "steal-control",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          duration: "permanent",
        },
        {
          kind: "destroy",
          amount: 1,
          timing: "turn-end",
          binding: "selection",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1629,
    torSlug: "antropofagos",
    catalogueName: "antropofagos",
  },
} satisfies IMyloCardEntry;

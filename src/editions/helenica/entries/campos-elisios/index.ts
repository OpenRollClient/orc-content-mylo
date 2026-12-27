import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "069",
  name: {
    en: "Campos Elisios",
    es: "Campos Elisios",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, mientras Campos Elisios esté en juego,puedes pagar 5 de oro para buscar un Aliado en tu Cementerio y ponerlo en tu Línea de Defensa sin pagar su coste.",
  flavorText:
    "El descanso de los justos, un milagro en cada esquina y la esperanza de regresar algún día.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 5,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "defense",
          placement: "free-play",
          minCount: 1,
          maxCount: 1,
        },
      ],
      usesPerTurn: 10,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1581,
    torSlug: "campos-elisios",
    catalogueName: "campos elisios",
  },
} satisfies IMyloCardEntry;

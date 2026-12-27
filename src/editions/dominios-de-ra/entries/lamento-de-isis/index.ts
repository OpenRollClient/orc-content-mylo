import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "050",
  name: {
    en: "Lamento de Isis",
    es: "Lamento de Isis",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Destruye uno de tus Aliados de raza Eterno para buscar una carta de Aliado en tu Mazo Castillo y ponerla en juego sin pagar su coste.",
  flavorText:
    "Cantemos a la muerte de Osiris, lloremos su cabeza caída, la luz ha abandonado al mundo ¡Derramen sus lágrimas, estrellas, fuegos y ríos! ¡Lloren niños del Nilo porque su señor ha muerto!.",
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
            lineage: "eternal",
            flags: [],
          },
        },
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Castle"],
          toZone: "defense",
          placement: "free-play",
          minCount: 1,
          maxCount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1798,
    torSlug: "lamento-de-isis",
    catalogueName: "lamento de isis",
  },
} satisfies IMyloCardEntry;

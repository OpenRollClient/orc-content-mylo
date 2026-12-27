import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "074",
  name: {
    en: "Llewelyn Silvervoice",
    es: "Llewelyn Voz de Plata",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: ["On entry, choose an opposing Ally and return it to hand."],
  abilityTextEs:
    "Cuando Llewelyn voz de plata entra en juego, elige un Aliado oponente y súbelo a su mano.",
  flavorText:
    "El bardo recorre el mundo con una canción, aunque sus bromas lo llevan cada cierto tiempo al calabozo de algún Duque Celoso.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          fromZones: ["InPlay"],
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    recordId: 1350,
    torSlug: "llewelyn-voz-de-plata",
    catalogueName: "llewelyn voz de plata",
    unityArtworkId: 474,
  },
} satisfies IMyloCardEntry;

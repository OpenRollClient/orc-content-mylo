import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "058",
  name: {
    en: "Aliento de Anubis",
    es: "Aliento de Anubis",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Pon en juego un Aliado de tu Cementerio reduciendo su coste en 2.",
  flavorText:
    'El señor de las tierras del oeste entró en la sala y pronunció sus palabras: "Las puertas de Akeru se abren para ti, las puertas de Geb se abren para ti, te marchas cuando Anubis te llama".',
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          select: 1,
          fromZones: ["Graveyard"],
          toZone: "defense",
          placement: "discounted-play",
          playCostDelta: -2,
        },
      ],
    },
  ],
  source: {
    recordId: 1806,
    torSlug: "aliento-de-anubis",
    catalogueName: "aliento de anubis",
  },
} satisfies IMyloCardEntry;

import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "115",
  name: {
    en: "Sokar-Wesir",
    es: "Sokar-Wesir",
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
    "En tu Fase de Vigilia, destruye uno de tus Oros sin Habilidades que esté en tu Reserva para buscar un Aliado de raza Eterno en tu Cementerio y ponerlo en juego sin pagar su coste.",
  flavorText:
    "Osiris es una deidad fecunda que se manifiesta en la vegetación, y como tal, los egipcios entendían que moría en la estación mas seca y renacía tras la retirada de las aguas de la crecida.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          select: 1,
          target: {
            side: "own",
            area: "single",
            flags: ["BlankGoldOnly"],
            lineage: "none",
            kindFlags: ["Gold"],
            zones: ["Reserve"],
          },
          holdForPayment: 1,
        },
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "eternal",
            kindFlags: ["Ally"],
            zones: ["Graveyard"],
          },
          fromZones: ["Graveyard"],
          placement: "free-play",
          toZone: "defense",
          requireDestroyed: 1,
        },
      ],
    },
  ],
  rules: {
    flags: ["VigilOnly"],
  },
  source: {
    recordId: 1863,
    torSlug: "sokar-wesir",
    catalogueName: "sokar-wesir",
  },
} satisfies IMyloCardEntry;

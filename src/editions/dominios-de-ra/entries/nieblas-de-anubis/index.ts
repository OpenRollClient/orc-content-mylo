import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "192",
  name: {
    en: "Nieblas de Anubis",
    es: "Nieblas de Anubis",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a un ataque oponente juega Nieblas de Anubis para tomar de su Cementerio un Aliado de fuerza 3 o menos y pónlo en tu Línea de Defensa, sin pagar su coste. Este Aliado puede ser declarado bloqueador en la Fase Final debe ser destruido.",
  flavorText:
    "El misterioso señor de estas tierras esconde un secreto enorme: el parpadeo de la vida y la muerte... Verás como un fantasma aparece en la niebla, quizás lo reconozcas, eres tú... Si no sigues los preceptos de Ra.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          fromZones: "graveyard",
          toZone: "defense",
          placement: "free-play",
          maxTargetForce: 3,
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
      responseTriggers: ["attack-ready"],
    },
  ],
  source: {
    recordId: 1940,
    torSlug: "nieblas-de-anubis",
    catalogueName: "nieblas de anubis",
  },
} satisfies IMyloCardEntry;

import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "201",
  name: {
    en: "Serpiente de Bronce",
    es: "Serpiente de Bronce",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que tu oponente destruya una de tus cartas oro, ese oro es devuelto a la mano.",
  flavorText:
    "Las serpientes custodias protegen hermosos tesoros dejados atrás por civilizaciones perdidas.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 0,
          preventKind: "departure",
          toZone: "hand",
        },
      ],
      responseTriggers: ["destruction"],
      triggerFilter: {
        side: "own",
        kindFlags: ["Gold"],
      },
      responseByOpponent: 1,
    },
  ],
  source: {
    recordId: 1713,
    torSlug: "serpiente-de-bronce",
    catalogueName: "serpiente de bronce",
  },
} satisfies IMyloCardEntry;

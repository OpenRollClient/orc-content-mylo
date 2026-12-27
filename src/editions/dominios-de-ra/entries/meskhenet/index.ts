import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "030",
  name: {
    en: "Meskhenet",
    es: "Meskhenet",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Meskhenet esté en juego, en respuesta a que tu oponente juegue una carta que no sea Oro, puedes botar la carta superior de tu Mazo Castillo y si es del mismo tipo, la carta oponente es anulada.",
  flavorText:
    "Si te atreves a cruzar mi portal, recuerda que el detino puede estar encerrado en un pedazo de cristal, una hoja de olivo o el canto de un pájaro.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "counter-play",
          amount: 1,
          requireMilledMatch: 1,
        },
      ],
      responseTriggers: ["card-play"],
      triggerFilter: {
        side: "opposing",
        kindFlags: ["AnyNonGold"],
      },
      unlimitedUses: 1,
    },
  ],
  source: {
    recordId: 1778,
    torSlug: "meskhenet",
    catalogueName: "meskhenet",
  },
} satisfies IMyloCardEntry;

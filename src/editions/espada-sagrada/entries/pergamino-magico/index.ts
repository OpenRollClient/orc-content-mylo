import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "122",
  name: {
    en: "Magic Scroll",
    es: "Pergamino Mágico",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder", "mill", "cancel-or-suppress"],
  abilityNotes: [
    "Find a Talisman in your Castle and put it in hand.",
    "The opponent can mill 3 to cancel this Talisman.",
  ],
  abilityTextEs:
    "Busca un Talismán en tu mazo castillo y ponlo en tu mano. Tu oponente puede botar 3 cartas para anular Pergamino Mágico.",
  flavorText:
    "Pocos saben leer sus secretos, pero aquellos que pueden hacerlo tienen una vida llena de riquezas y placeres.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "opponent-choice",
          amount: 0,
          punisherCost: {
            kind: "mill-self",
            amount: 3,
          },
          fallbackOperations: [
            {
              kind: "search-zone",
              amount: 1,
              target: {
                side: "own",
                area: "single",
                lineage: "none",
                flags: [],
                zones: ["Castle"],
                kindFlags: ["Talisman"],
              },
              fromZones: ["Castle"],
              toZone: "hand",
              minCount: 0,
              maxCount: 1,
              optional: 1,
            },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 1398,
    torSlug: "pergamino-magico",
    catalogueName: "pergamino magico",
    unityArtworkId: 522,
  },
} satisfies IMyloCardEntry;

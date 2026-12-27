import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "148",
  name: {
    en: "Royal Falconer",
    es: "Halconero Real",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 0,
  force: 0,
  printedKeywords: [],
  abilityFamilies: ["draw", "discard"],
  abilityNotes: ["On entry, draw 1 unless the opponent chooses to discard 1."],
  abilityTextEs:
    "Cuando entra en juego roba 1 carta, a menos que tu oponente descarte 1.",
  flavorText:
    "Los halcones del reino son famosos por sus habilidades, esto es gracias a la paciencia de estos hábiles artistas.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "opponent-choice",
          amount: 0,
          punisherCost: {
            kind: "discard-hand",
            amount: 1,
          },
          fallbackOperations: [
            {
              kind: "draw",
              amount: 1,
              fromZones: "castle",
            },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 1424,
    torSlug: "halconero-real",
    catalogueName: "halconero real",
    unityArtworkId: 548,
  },
} satisfies IMyloCardEntry;

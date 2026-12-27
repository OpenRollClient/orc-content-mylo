import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "014",
  name: {
    en: "Heracles",
    es: "Heracles",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "royal",
  cost: 5,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Heracles entra en juego, si tienes El Gran Zeus en juego, tu oponente debe jugar con su mano descubierta mientras tengas ambos Aliados en juego.",
  flavorText:
    "El poderoso hijo de Zeus se levantó con la esperanza de encontrar libertad para el hombre.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "opposing",
            revealHand: 1,
            condition: {
              kind: "controls-named-card",
              cardNameKey: "el-gran-zeus",
              side: "own",
            },
          },
          duration: "while-source-in-play",
          condition: {
            kind: "controls-named-card",
            cardNameKey: "el-gran-zeus",
            side: "own",
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1526,
    torSlug: "heracles",
    catalogueName: "heracles",
  },
} satisfies IMyloCardEntry;

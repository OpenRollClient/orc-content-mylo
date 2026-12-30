import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "015",
  name: {
    en: "Balor",
    es: "Balor",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: ["Unique"],
  abilityFamilies: ["choose-mode-or-name", "move-or-reorder", "attack-or-block"],
  abilityNotes: [
    "Only Lugh can block. During Vigil, name a card and recycle all matching copies in your Graveyard.",
  ],
  abilityTextEs:
    "En tu Fase de Vigilia puedes nombrar una carta, busca las copias de esa carta en tu Cementerio y barájalas en tu Mazo Castillo. Balor sólo puede ser bloqueado por Lugh. Carta única.",
  flavorText: "El amo de la muerte teme a un solo ser: Lugh, su nieto.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          chooseKind: "choose-card-name",
          publicNamePool: [],
        },
        {
          kind: "move-card",
          amount: 1,
          fromZones: "graveyard",
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "own",
            area: "all",
            flags: ["MatchChosenName", "IncludeGold"],
            lineage: "none",
          },
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  rules: {
    combat: {
      requireBlocker: {
        cardNameKey: "lugh",
      },
    },
    flags: ["Unique"],
  },
  source: {
    recordId: 8872,
    torSlug: "balor",
    catalogueName: "balor",
  },
} satisfies IMyloCardEntry;

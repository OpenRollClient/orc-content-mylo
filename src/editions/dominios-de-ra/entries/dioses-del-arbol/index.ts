import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "199",
  name: {
    en: "Dioses del Arbol",
    es: "Dioses del Arbol",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Nombra un tipo de carta y muestra la carta superior de tu Mazo Castillo, si es de ese tipo, puedes ver la Mano de tu oponente. La carta mostrada debe ser barajada.",
  flavorText:
    "Si me hablas te daré la respuesta, puedo ser pequeña, pero he vivido más tiempo que los poderosos señores del cielo.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          chooseKind: "choose-card-kind",
        },
        {
          kind: "top-n-branch",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            flags: ["MatchChosenKind"],
            lineage: "none",
          },
          matchZone: "castle",
          matchPlacement: "castle-shuffle",
          missZone: "castle",
          missPlacement: "castle-shuffle",
        },
        {
          kind: "reveal-cards",
          amount: 1,
          target: {
            side: "opposing",
            area: "all",
            flags: [],
            lineage: "none",
          },
          dynamicAmount: "opposing-hand-count",
          requireRevealMatch: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1947,
    torSlug: "dioses-del-arbol",
    catalogueName: "dioses del arbol",
  },
} satisfies IMyloCardEntry;

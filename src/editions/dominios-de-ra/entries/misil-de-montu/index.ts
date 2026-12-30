import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "122",
  name: {
    en: "Misil de Montu",
    es: "Misil de Montu",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["mill"],
  abilityNotes: ["Ra #242. Requires a friendly Montu or Totem to mill four opposing Castle cards."],
  abilityTextEs:
    "Si tu oponente tiene en juego dos o más Tótem, debe botar 4 cartas de su Mazo Castillo.",
  flavorText:
    "Un extraño resplandor voló por los aires, todo fue destrucción. Los sobrevivientes sólo reconocieron un nombre antes de desmayarse: Montu.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 4,
        },
      ],
      condition: {
        kind: "controls-name-or-kind",
        cardNameKey: "montu",
        kindFlags: ["Totem"],
        side: "own",
      },
    },
  ],
  source: {
    recordId: 1870,
    torSlug: "misil-de-montu",
    catalogueName: "misil de montu",
  },
} satisfies IMyloCardEntry;

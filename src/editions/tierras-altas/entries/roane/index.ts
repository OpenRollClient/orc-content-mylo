import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "323",
  name: {
    en: "Roane",
    es: "Roane",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Roane entra en juego, puedes botar 2 cartas de tu Mazo Castillo para que un oponente se descarte de una carta.",
  flavorText:
    "Seres de infinita piedad viven bajo las frías aguas del norte, nadie ha visto su reino, ni nadie sabe quién es su señor.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 2,
        },
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 9180,
    torSlug: "roane",
    catalogueName: "roane",
  },
} satisfies IMyloCardEntry;

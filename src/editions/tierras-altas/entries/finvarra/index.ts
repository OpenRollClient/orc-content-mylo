import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "281",
  name: {
    en: "Finvarra",
    es: "Finvarra",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Finvarra sea declarado Atacante, puedes elegir un Aliado oponente. Este Aliado no podrá ser declarado Bloqueador.",
  flavorText:
    "Algunos le llaman el Rey de los Muertos, pero prefiere a los guerreros vivos para medir su fuerza.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          protectionFlags: ["CannotBlock"],
          duration: "turn",
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9138,
    torSlug: "finvarra",
    catalogueName: "finvarra",
  },
} satisfies IMyloCardEntry;

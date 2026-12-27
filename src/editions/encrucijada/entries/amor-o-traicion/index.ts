import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "346",
  name: {
    en: "Amor o Traicion",
    es: "Amor o Traicion",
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
    "Bota 3 cartas de tu Mazo Castillo para que uno de tus Aliados gane 3 a la fuerza hata la Fase Final.",
  flavorText:
    "Destruí a mi hermano, dejé atrás a los sirios y a los persas. Aun así seré quien salve a la Tierra de los Prolomeos... Si he de amar a César, lo haré.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 3,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
      activationCosts: [
        {
          kind: "mill-self",
          amount: 3,
        },
      ],
    },
  ],
  source: {
    recordId: 9333,
    torSlug: "amor_o_traicion",
    catalogueName: "amor o traicion",
  },
} satisfies IMyloCardEntry;

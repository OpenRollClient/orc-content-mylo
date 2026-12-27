import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "171",
  name: {
    en: "Ingcel Solo un Ojo",
    es: "Ingcel Solo un Ojo",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si en tu Fase de Vigilia tu oponente tiene en juego a Daana, puedes pagar 3 de Oro para destruirla.",
  flavorText:
    "Un pirata de extraños poderes amenaza a los señores Danaan, su desprecio por la vida no tiene límites.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            cardNameKey: "daana",
          },
        },
      ],
      usesPerTurn: 50,
    },
  ],
  source: {
    recordId: 9028,
    torSlug: "ingcel_solo_un_ojo",
    catalogueName: "ingcel solo un ojo",
  },
} satisfies IMyloCardEntry;

import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "003",
  name: {
    en: "Cesar Augusto",
    es: "Cesar Augusto",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que tu oponente baje una carta, puedes subir César Augusto a tu mano para anularla.",
  flavorText:
    "Él dominaría los fuegos de un imperio, como un gigante domina los cielos.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "counter-play",
          amount: 0,
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "return-self-to-hand",
          amount: 1,
        },
      ],
      responseTriggers: ["card-play"],
    },
  ],
  source: {
    recordId: 8796,
    torSlug: "cesar_augusto",
    catalogueName: "cesar augusto",
  },
} satisfies IMyloCardEntry;

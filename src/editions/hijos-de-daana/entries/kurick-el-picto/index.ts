import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "093",
  name: {
    en: "Kurick el Picto",
    es: "Kurick el Picto",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 2,
  force: 5,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Para que Kurick, el Picto entre en juego, debes destruir 2 Oros.",
  flavorText:
    "En las sombras brilla una antinatural luz, es el hechicero picto que ha vendido su alma. El poder es el mejor regalo, aun si viene de las sombras.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [],
      activationCosts: [
        {
          kind: "destroy-own-gold",
          amount: 2,
        },
      ],
    },
  ],
  source: {
    recordId: 8950,
    torSlug: "kurick_el_picto",
    catalogueName: "kurick el picto",
  },
} satisfies IMyloCardEntry;

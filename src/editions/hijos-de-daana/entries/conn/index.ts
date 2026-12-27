import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "031",
  name: {
    en: "Conn",
    es: "Conn",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Conn esté en juego, todos tus Aliados de raza Defensor ganan 1 a la fuerza. En respuesta a que Conn no sea declarado atacante, tus Aliados de raza Defensor pueden ser agrupados en la Fase Final.",
  flavorText:
    "Conocido por sus cientos de victorias militares, será suyo el título de alto rey.",
  rules: {
    forceModifiers: [
      {
        condition: "own-lineage",
        amount: 1,
        lineage: "defender",
      },
    ],
  },
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "defender",
            flags: [],
            zones: ["Attack"],
          },
        },
      ],
      optional: 1,
      condition: {
        kind: "source-in-defense",
      },
    },
  ],
  source: {
    recordId: 8888,
    torSlug: "conn",
    catalogueName: "conn",
  },
} satisfies IMyloCardEntry;

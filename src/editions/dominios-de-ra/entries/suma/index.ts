import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "040",
  name: {
    en: "Suma",
    es: "Suma",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "Priests gain one Force. On your block declaration the other friendly Priests gain two more this turn.",
  ],
  abilityTextEs:
    "Mientras Suma esté en juego, tus Aliados de raza Sacerdote ganan 1 a la fuerza. En respuesta a declarar su bloqueo, tus demás Aliados de raza Sacerdote ganan 2 a la fuerza.",
  flavorText:
    "Hermana, no creas que los hombres son mejores que tú. Nuestro Ka es brillante, y nuestros versos poderosos, sé que el futuro será mejor.",
  rules: {
    forceModifiers: [
      {
        condition: "own-lineage",
        amount: 1,
        lineage: "priest",
      },
    ],
  },
  behavior: [
    {
      trigger: "own-block-declared",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "own",
            area: "all",
            lineage: "priest",
            flags: ["ExcludeSelf"],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 1788,
    torSlug: "suma",
    catalogueName: "suma",
  },
} satisfies IMyloCardEntry;

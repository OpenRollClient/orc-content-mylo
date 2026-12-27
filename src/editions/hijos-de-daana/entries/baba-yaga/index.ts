import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "166",
  name: {
    en: "Baba Yaga",
    es: "Baba Yaga",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Baba Yaga entra en juego, destruye un Aliado oponente de fuerza 1.",
  flavorText:
    "Soy la reina bruja y tengo un regalo para ti, querido niño, ¿deseas probar las delicias que tengo en mi casa?.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          maxTargetForce: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            minForce: 1,
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9023,
    torSlug: "baba_yaga",
    catalogueName: "baba yaga",
  },
} satisfies IMyloCardEntry;

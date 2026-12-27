import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "032",
  name: {
    en: "Osorkhon el Grande",
    es: "Osorkhon el Grande",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: ["Unblockable"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En la Fase Final, puedes agrupar a Osorkhon el Grande. Si tienes dos o más Aliados de raza Sacerdote en juego, Osorkhon el Grande es Imbloqueable.",
  flavorText:
    "Fui un general, ahora soy un monje, eso no significa que haya olvidado las artes de guerra. Aún puedo vencerte ocn los ojos cerrados.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-lineage",
        amount: 0,
        lineage: "priest",
        conditionGate: {
          kind: "has-own-lineage-count",
          count: 2,
          lineage: "priest",
        },
        grantedCardFlags: ["Unblockable"],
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
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1780,
    torSlug: "osorkhon-el-grande",
    catalogueName: "osorkhon el grande",
  },
} satisfies IMyloCardEntry;

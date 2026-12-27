import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "158",
  name: {
    en: "Mahu",
    es: "Mahu",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Mahu es declarado atacante, en la Fase Final debe ser Desterrado.",
  flavorText:
    "Uno de los hijos de Bastet, el más sanguinario y violento de todos, quizás también el menos accesible de todos los dioses.",
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
        },
      ],
      condition: {
        kind: "source-attacking",
      },
    },
  ],
  source: {
    recordId: 1906,
    torSlug: "mahu",
    catalogueName: "mahu",
  },
} satisfies IMyloCardEntry;

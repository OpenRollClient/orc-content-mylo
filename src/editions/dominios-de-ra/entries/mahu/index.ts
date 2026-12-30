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
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "move-or-reorder", "choose-mode-or-name", "destroy"],
  abilityNotes: [
    "Ra #286. Can attack immediately. If it attacked, choose at turn end between returning it to hand and destroying another friendly Ally.",
  ],
  abilityTextEs: "Si Mahu es declarado atacante, en la Fase Final debe ser Desterrado.",
  flavorText:
    "Uno de los hijos de Bastet, el más sanguinario y violento de todos, quizás también el menos accesible de todos los dioses.",
  rules: { flags: ["AttackOnEntry"] },
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "return-to-hand",
              operations: [
                {
                  kind: "move-card",
                  amount: 1,
                  target: { side: "own", area: "single", flags: ["SelfOnly"], lineage: "none" },
                  fromZones: ["InPlay"],
                  toZone: "hand",
                },
              ],
            },
            {
              label: "destroy",
              operations: [
                {
                  kind: "destroy",
                  amount: 1,
                  select: 1,
                  asCost: 1,
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    flags: ["ExcludeSelf"],
                    kindFlags: ["Ally"],
                  },
                },
              ],
            },
          ],
        },
      ],
      condition: { kind: "source-attacked" },
    },
  ],
  source: {
    recordId: 1906,
    torSlug: "mahu",
    catalogueName: "mahu",
  },
} satisfies IMyloCardEntry;

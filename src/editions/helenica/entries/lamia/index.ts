import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "187",
  name: {
    en: "Lamia",
    es: "Lamia",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Lamia es declarado bloqueador, el Aliado oponente atacante pierde 1 a la fuerza.",
  flavorText: "Cruel, llena de rabia, tu sangre beberá si descuidas tus pasos.",
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: -1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          duration: "turn",
          binding: "event-card",
        },
      ],
    },
  ],
  source: {
    recordId: 1699,
    torSlug: "lamia",
    catalogueName: "lamia",
  },
} satisfies IMyloCardEntry;

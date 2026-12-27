import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "150",
  name: {
    en: "Mercenario Hoplita",
    es: "Mercenario Hoplita",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Guerra de Talismánes Mercenario Hoplita puede duplicar su fuerza. Si lo hace, al finalizar el turno debe ser destruido.",
  flavorText: "Combatirán como leones, nadie se les equipara en este mundo.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-copy",
        amount: 0,
        lineage: "none",
        conditionGate: {
          kind: "during-combat",
        },
        grantedCardFlags: ["Flash"],
      },
    ],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "set-force",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          duration: "turn",
          dynamicAmount: "double-force",
        },
        {
          kind: "schedule-self-destruction",
          amount: 0,
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 1662,
    torSlug: "mercenario-hoplita",
    catalogueName: "mercenario hoplita",
  },
} satisfies IMyloCardEntry;

import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "205",
  name: {
    en: "Hatmeyth",
    es: "Hatmeyth",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["protection", "move-or-reorder", "resource-cost"],
  abilityNotes: [],
  abilityTextEs: "Uno de tus Aliados no recibe daño en Batalla Mitológica.",
  flavorText:
    "Una arcana dama pez alimenta a la bella gente del delta, su deber fue cuidar a los antiguos egipcios.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      responseTriggers: ["destruction"],
      responseAbilityOnly: 1,
      responseByOpponent: 1,
      triggerFilter: { side: "own", kindFlags: ["Ally"] },
      operations: [{ kind: "prevent-effect", amount: 0, preventKind: "departure" }],
    },
    {
      trigger: "while-in-graveyard",
      goldCost: 1,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["Graveyard"],
          target: { side: "own", area: "single", lineage: "none", flags: ["SelfOnly"] },
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
    },
  ],
  source: {
    recordId: 1953,
    torSlug: "hatmeyth",
    catalogueName: "hatmeyth",
  },
} satisfies IMyloCardEntry;

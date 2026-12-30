import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "160",
  name: {
    en: "Pepi I",
    es: "Pepi I",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "destroy"],
  abilityNotes: [
    "Pepi I. Must attack on entry. After blocking, destroy this Ally at the end of your next turn.",
  ],
  abilityTextEs:
    "Su reinado fue largo y sus obras gloriosas. Un suspiro se llevó sus logros, el tiempo es la peor tormenta, las gotas de su lluvia no tienen compasión.",
  rules: { flags: ["AttackOnEntry"], cardNameKey: "pepi-i" },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          duration: "turn",
          combatFlags: ["MustAttack", "RequireDeclaration"],
          target: { side: "own", area: "single", flags: ["SelfOnly"], lineage: "none" },
        },
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          timing: "next-turn-end",
          target: { side: "own", area: "single", flags: ["SelfOnly"], lineage: "none" },
        },
      ],
    },
  ],
  source: {
    recordId: 1908,
    torSlug: "pepi-l",
    catalogueName: "pepi l",
  },
} satisfies IMyloCardEntry;

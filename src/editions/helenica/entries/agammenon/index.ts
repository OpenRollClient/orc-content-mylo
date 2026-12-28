import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "159",
  name: {
    en: "Agammenon",
    es: "Agammenon",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "vassal",
  cost: 4,
  force: 3,
  printedKeywords: ["Fury"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Agammenon debe atacar cuando entra en juego. Al final del turno, debe ser desterrado.",
  flavorText:
    "Comandante, rey, la violencia solo engendra violencia mientras el destino sólo engendra acertijos.",
  rules: {
    flags: ["AttackOnEntry"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          duration: "turn",
          combatFlags: ["MustAttack"],
        },
      ],
    },
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
        },
      ],
      condition: {
        kind: "self-entered-this-turn",
      },
    },
  ],
  source: {
    recordId: 1671,
    torSlug: "agammenon",
    catalogueName: "agammenon",
  },
} satisfies IMyloCardEntry;

import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "038",
  name: {
    en: "Noctumbros",
    es: "Noctumbros",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "royal",
  cost: 1,
  force: 3,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "banish"],
  abilityNotes: ["Must attack on entry if able. Exile at the end of that turn."],
  abilityTextEs:
    "Noctumbros debe atacar el turno que entra en juego y luego, al final del turno, debe ser desterrado.",
  flavorText:
    "En los infiernos esconden su rostro, sintiendo vergüenza de sus pecados ni hombres, ni dioses, ni demonios.",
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
          combatFlags: ["MustAttack", "RequireDeclaration"],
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
    recordId: 1550,
    torSlug: "noctumbros",
    catalogueName: "noctumbros",
  },
} satisfies IMyloCardEntry;

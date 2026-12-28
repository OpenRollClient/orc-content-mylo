import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "098",
  name: {
    en: "Gibberling",
    es: "Gibberling",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 3,
  force: 3,
  printedKeywords: ["Fury"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Gibberling puede atacar el turno que entra en juego, si lo hace no puede ser agrupado.",
  flavorText:
    "Se esconden en la oscuridad de los bosques, pero están listos para atacar cuando lo ordenen sus amos.",
  rules: {
    flags: ["AttackOnEntry"],
  },
  behavior: [
    {
      trigger: "attack",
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
          duration: "permanent",
          protectionFlags: ["CannotRegroup"],
        },
      ],
      condition: {
        kind: "self-entered-this-turn",
      },
    },
  ],
  source: {
    recordId: 8955,
    torSlug: "gibberling",
    catalogueName: "gibberling",
  },
} satisfies IMyloCardEntry;

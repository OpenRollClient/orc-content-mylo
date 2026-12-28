import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "186",
  name: {
    en: "Coperos",
    es: "Coperos",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: ["Fury"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "coperos puede atacar el turno que entra en juego, si lo hace es Imbloqueable hasta la Fase Final.",
  flavorText:
    "¿Que no somos importantes? Cree lo que quieras, cuando la sed mate a tu rey, o un enemigo ponga ponzoña en su vino, verás cuan importante resultamos ser.",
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
          duration: "turn",
          cardFlags: ["Unblockable"],
        },
      ],
      condition: {
        kind: "self-entered-this-turn",
      },
    },
  ],
  source: {
    recordId: 9043,
    torSlug: "coperos",
    catalogueName: "coperos",
  },
} satisfies IMyloCardEntry;

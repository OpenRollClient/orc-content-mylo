import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "152",
  name: {
    en: "Royal Guard",
    es: "Guardia Real",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "destroy"],
  abilityNotes: [
    "The Guard must attack on entry and on every one of your turns.",
    "Destroy it if it skips an attack.",
  ],
  abilityTextEs:
    "Guardia Real debe atacar al entrar en juego en todos tus turnos. Si algún turno no ataca, debe ser destruido.",
  flavorText:
    "Los guardias de la ciudad son bien entrenados por Sir Owen, están preparados para cualquier batalla, pero cuando nadie los ve buena es una siesta.",
  rules: {
    combatFlags: ["MustAttack"],
    flags: ["AttackOnEntry"],
  },
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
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
        kind: "source-in-defense",
      },
    },
  ],
  original: {
    kind: "ally",
    printedKeywords: [],
  },
  source: {
    recordId: 1428,
    torSlug: "guardia-real",
    catalogueName: "guardia real",
    unityArtworkId: 552,
  },
} satisfies IMyloCardEntry;

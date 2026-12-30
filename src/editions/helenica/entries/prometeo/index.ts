import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "037",
  name: {
    en: "Prometeo",
    es: "Prometeo",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "resource-cost"],
  abilityNotes: ["Can attack on entry. When attacking, pay one Gold to evade blocks this turn."],
  abilityTextEs:
    "Prometeo puede atacar el turno que entra en juego. En respuesta a ser declarado atacante, puedes pagar 1 de oro para que sea imbloqueable, hasta el final del turno.",
  flavorText:
    "Velocidad, Vigor y Destreza, son sus virtudes, la independencia del hombre, su sueño.",
  rules: {
    flags: ["AttackOnEntry"],
  },
  behavior: [
    {
      trigger: "attack",
      optional: 1,
      goldCost: 1,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          duration: "turn",
          target: { side: "own", area: "single", flags: ["SelfOnly"], lineage: "none" },
          cardFlags: ["Unblockable"],
        },
      ],
    },
  ],
  source: {
    recordId: 1549,
    torSlug: "prometeo",
    catalogueName: "prometeo",
  },
} satisfies IMyloCardEntry;

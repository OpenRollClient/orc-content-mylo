import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "185",
  name: {
    en: "Guerreras Britanicas",
    es: "Guerreras Britanicas",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 1,
  force: 1,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "modify-force"],
  abilityNotes: [
    "Daana Anniversary. Immediate attacker. On declaration gain one Force for each other Ally in your attack line.",
  ],
  abilityTextEs:
    "Por cada Aliado de raza Defensor que tengas en juego, Guerreras Británicas gana 1 a la fuerza.",
  flavorText: "Si la pureza y la guerra tuviesen una sola cara, ellas se la darían.",
  rules: { flags: ["AttackOnEntry"] },
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          dynamicAmount: "other-own-attackers",
          duration: "turn",
          target: {
            side: "own",
            area: "single",
            flags: ["SelfOnly"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9042,
    torSlug: "guerreras_britanicas",
    catalogueName: "guerreras britanicas",
  },
} satisfies IMyloCardEntry;

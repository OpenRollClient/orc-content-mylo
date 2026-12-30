import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "033",
  name: {
    en: "Oceano",
    es: "Oceano",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "royal",
  cost: 5,
  force: 4,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block", "modify-force"],
  abilityNotes: [
    "Immediate attack. Double Force on declaration if no other friendly Allies are in play.",
  ],
  abilityTextEs: "Si no hay Aliados de raza Olímpico en juego, Océano duplica su fuerza.",
  flavorText: "Suyos fueron los mares y las aguas antes de la llegada de los dioses.",
  rules: { flags: ["AttackOnEntry"] },
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      condition: { kind: "max-own-allies-in-play", count: 1 },
      operations: [
        { kind: "increase-own-force", amount: 1, dynamicAmount: "self-force", duration: "turn" },
      ],
    },
  ],
  source: {
    recordId: 1545,
    torSlug: "oceano",
    catalogueName: "oceano",
  },
} satisfies IMyloCardEntry;

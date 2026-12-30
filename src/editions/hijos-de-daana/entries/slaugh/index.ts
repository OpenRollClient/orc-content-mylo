import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "024",
  name: {
    en: "Slaugh",
    es: "Slaugh",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "Daana Anniversary. Each copy boosts other friendly Shadows when two are in play.",
  ],
  abilityTextEs:
    "Mientras tengas 2 o más copias de Slaugh en juego, no se podrán jugar Aliados de raza Olímpico.",
  flavorText: "La unión de criaturas perversas, los Glaugh no perdonarán ni a los dioses.",
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        amount: 1,
        lineage: "shadow",
        conditionGate: {
          kind: "controls-named-card",
          count: 2,
          side: "own",
          cardNameKey: "slaugh",
        },
      },
    ],
  },
  source: {
    recordId: 8881,
    torSlug: "slaugh",
    catalogueName: "slaugh",
  },
} satisfies IMyloCardEntry;

import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "182",
  name: {
    en: "Ambiorix",
    es: "Ambiorix",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "draw"],
  abilityNotes: ["Leyendas PB 4.0. Can attack immediately. On destruction you may draw a card."],
  abilityTextEs: "Si Julio César está en juego, Ambiorix puede atacar cuando entra en juego.",
  flavorText:
    "Un general debe tomar decisiones de general, un hombre debe tomar las decisiones de un dios.",
  rules: { flags: ["AttackOnEntry"] },
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      optional: 1,
      operations: [{ kind: "draw", amount: 1, fromZones: ["Castle"] }],
    },
  ],
  source: {
    recordId: 9039,
    torSlug: "ambiorix",
    catalogueName: "ambiorix",
  },
} satisfies IMyloCardEntry;

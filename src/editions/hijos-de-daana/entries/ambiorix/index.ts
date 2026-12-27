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
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Julio César está en juego, Ambiorix puede atacar cuando entra en juego.",
  flavorText:
    "Un general debe tomar decisiones de general, un hombre debe tomar las decisiones de un dios.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-copy",
        amount: 0,
        lineage: "none",
        conditionGate: {
          kind: "controls-named-card",
          count: 1,
          side: "any",
          cardNameKey: "julio-cesar",
        },
        grantedCardFlags: ["AttackOnEntry"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9039,
    torSlug: "ambiorix",
    catalogueName: "ambiorix",
  },
} satisfies IMyloCardEntry;

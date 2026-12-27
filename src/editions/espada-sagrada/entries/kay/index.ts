import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "147",
  name: {
    en: "Sir Kay",
    es: "Kay",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: ["Kay can attack only while Arthur is in play."],
  abilityTextEs: "Sólo puede atacar si Rey Arturo Pendragón está en juego.",
  flavorText:
    "Pronto será Caballero, el medio hermano de Arturo se ha ganado un nombre propio en la corte.",
  rules: {
    forceModifiers: [
      {
        condition: "self-if-controls-named",
        amount: 0,
        lineage: "none",
        conditionGate: {
          kind: "controls-named-card",
          count: 1,
          side: "any",
          cardNameKey: "arthur-pendragon",
          negated: 1,
        },
        grantedProtectionFlags: ["CannotAttack"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1423,
    torSlug: "kay",
    catalogueName: "kay",
    unityArtworkId: 547,
  },
} satisfies IMyloCardEntry;

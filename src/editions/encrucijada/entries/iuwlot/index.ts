import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "248",
  name: {
    en: "Iuwlot",
    es: "Iuwlot",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Los Tótem no pueden ser afectados por habilidades de cartas oponentes.",
  flavorText:
    "No soy un Sacerdote, no te confundas, yo pretendo traerte algo más oscuro. Ven príncipe persa, entra en mi humilde morada y te mostraré porqué llaman a ésta la tierra eterna.",
  rules: {
    auras: [
      {
        side: "any",
        kindFlags: ["Totem"],
        protectionFlags: ["ImmuneOpposingEffects"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9235,
    torSlug: "iuwlot",
    catalogueName: "iuwlot",
  },
} satisfies IMyloCardEntry;

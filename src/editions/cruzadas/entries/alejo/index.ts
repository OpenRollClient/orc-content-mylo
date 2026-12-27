import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "054",
  name: {
    en: "Alejo",
    es: "Alejo",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Alejo se considera imbloqueable.",
  flavorText:
    "Un emperador cansado verá a su imperio en ruinas, la esperanza se desvanece en los pasillos de su palacio.",
  rules: {
    flags: ["Unblockable"],
  },
  behavior: [],
  source: {
    recordId: 8783,
    torSlug: "alejo",
    catalogueName: "alejo",
  },
} satisfies IMyloCardEntry;

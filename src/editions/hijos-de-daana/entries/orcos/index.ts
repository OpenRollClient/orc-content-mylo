import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "092",
  name: {
    en: "Orcos",
    es: "Orcos",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Orcos es Imbloqueable.",
  flavorText:
    "Los Orcos recorren Europa, nada los detendrá, ni siquiera los valientes galos.",
  rules: {
    flags: ["Unblockable"],
  },
  behavior: [],
  source: {
    recordId: 8949,
    torSlug: "orcos",
    catalogueName: "orcos",
  },
} satisfies IMyloCardEntry;

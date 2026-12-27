import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "019",
  name: {
    en: "Dafne",
    es: "Dafne",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "royal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Dafne no puede ser afectada por Talismánes.",
  flavorText:
    "Ella resistirá cualquier tentación, no importa si esta es humana o divina.",
  rules: {
    protectionFlags: ["ImmuneTalismans"],
  },
  behavior: [],
  source: {
    recordId: 1531,
    torSlug: "dafne",
    catalogueName: "dafne",
  },
} satisfies IMyloCardEntry;

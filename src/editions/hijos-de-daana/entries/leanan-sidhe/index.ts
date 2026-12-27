import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "153",
  name: {
    en: "Leanan Sidhe",
    es: "Leanan Sidhe",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 1,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Leanan Sidhe no puede ser declarado atacante.",
  flavorText:
    "Preciosos seres se esconden de la luz. ¿Qué podré hacer para ganar su favor?",
  rules: {
    protectionFlags: ["CannotAttack"],
  },
  behavior: [],
  source: {
    recordId: 9010,
    torSlug: "leanan_sidhe",
    catalogueName: "leanan sidhe",
  },
} satisfies IMyloCardEntry;

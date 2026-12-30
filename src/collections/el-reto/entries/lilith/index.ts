import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "072",
  name: {
    en: "Lilith",
    es: "Lilith",
  },
  kind: "ally",
  lineage: "vampire",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block", "cancel-or-suppress", "restrict-actions"],
  abilityNotes: [],
  source: {
    legacyId: "lilith_el_reto",
    catalogueName: "LILITH",
  },
  rules: { combat: { silenceRivalAbilities: 1 } },
} satisfies IMyloLocalCardEntry;

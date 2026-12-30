import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "043",
  name: {
    en: "Atlas",
    es: "Atlas",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block", "protection"],
  abilityNotes: [],
  rules: {
    flags: ["BlockOnly"],
    combatFlags: ["CannotBeDestroyedByAbilities"],
    combat: { blockerDestructionMultiplier: 2 },
  },
  source: {
    legacyId: "atlas_el_reto",
    catalogueName: "ATLAS",
  },
} satisfies IMyloLocalCardEntry;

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
  abilityNotes: [
    "Mythos applies the multiplier only when this ally blocks. Combat destruction requires at least twice its current Force. Normal siege overflow and noncombat destruction still apply.",
  ],
  rules: {
    flags: ["BlockOnly"],
    combat: {
      blockerDestructionMultiplier: 2,
    },
  },
  source: {
    legacyId: "atlas_el_reto",
    catalogueName: "ATLAS",
  },
} satisfies IMyloLocalCardEntry;

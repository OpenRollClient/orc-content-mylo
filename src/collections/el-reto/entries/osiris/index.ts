import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "075",
  name: {
    en: "Osiris",
    es: "Osiris",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 5,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["protection"],
  abilityNotes: [],
  rules: {
    auras: [
      { side: "own", kindFlags: ["Totem"], cardFlags: ["Indestructible"] },
    ],
  },
  source: {
    legacyId: "osiris_el_reto",
    catalogueName: "OSIRIS",
  },
} satisfies IMyloLocalCardEntry;

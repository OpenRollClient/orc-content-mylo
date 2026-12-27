import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "067",
  name: {
    en: "Monte Olimpo",
    es: "Monte Olimpo",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Mientras Monte Olimpo esté en juego, no puedes ser atacado.",
  flavorText: "El hogar de los dioses, ningun mortal ha de entrar en el.",
  rules: {
    restrictions: [
      {
        side: "opposing",
        flags: ["NoAttack"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1579,
    torSlug: "monte-olimpo",
    catalogueName: "monte olimpo",
  },
} satisfies IMyloCardEntry;

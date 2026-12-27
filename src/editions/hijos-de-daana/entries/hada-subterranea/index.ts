import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "157",
  name: {
    en: "Hada Subterranea",
    es: "Hada Subterranea",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Hada Subterránea puede ser declarado atacante con Gwynn",
  flavorText: "Siniestra, juguetona, combate al mal con sus mismas armas.",
  behavior: [],
  rules: {
    combat: {
      mayAccompany: "gwynn",
    },
  },
  source: {
    recordId: 9014,
    torSlug: "hada_subterranea",
    catalogueName: "hada subterranea",
  },
} satisfies IMyloCardEntry;

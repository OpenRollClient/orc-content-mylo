import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "272",
  name: {
    en: "Kom Ombo",
    es: "Kom Ombo",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Única. El Daño Directo aumenta en 1.",
  flavorText:
    "Grecia tocó a Egipto con la sutileza de un beso, mientras que Egipto tocó a Grecia como un huracán.",
  behavior: [],
  rules: {
    flags: ["Unique"],
    auras: [
      {
        side: "any",
        directDamageDelta: 1,
      },
    ],
  },
  source: {
    recordId: 9259,
    torSlug: "kom_ombo",
    catalogueName: "kom ombo",
  },
} satisfies IMyloCardEntry;

import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "101",
  name: {
    en: "Ciclopes",
    es: "Ciclopes",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Cíclopes no pueden ser afectados por Talismánes oponentes.",
  flavorText:
    "Ayudaron en la guerra contra los titanes, su estirpe se divide en dos, una de ellas incluso se rebelaría contra los dioses.",
  rules: {
    protectionFlags: ["ImmuneOpposingTalismans"],
  },
  behavior: [],
  source: {
    recordId: 1613,
    torSlug: "ciclopes",
    catalogueName: "ciclopes",
  },
} satisfies IMyloCardEntry;

import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "167",
  name: {
    en: "Dragonel",
    es: "Dragonel",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "vassal",
  cost: 3,
  force: 5,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: ["This Dragon can only block."],
  abilityTextEs: "Sólo puede bloquear.",
  flavorText:
    'Una criatura creada mágicamente, tan sólo en caso de que los aliados Pictos pierdan su "efectividad".',
  rules: {
    flags: ["BlockOnly"],
  },
  behavior: [],
  source: {
    recordId: 1443,
    torSlug: "dragonel",
    catalogueName: "dragonel",
    unityArtworkId: 567,
  },
} satisfies IMyloCardEntry;

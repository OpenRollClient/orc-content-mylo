import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "162",
  name: {
    en: "Blood Drake",
    es: "Draco Sangre",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "modify-force"],
  abilityNotes: ["LPB4-274. Can attack immediately. Gains 1 Force while you control at least three Allies named Draco, including this one."],
  abilityTextEs: "Puede atacar cuando entra en juego.",
  flavorText:
    "Planea fríamente sus movimientos, sabe que sólo se triunfa cuando el enemigo está tan frío como la noche que lo vio nacer.",
  rules: {
    flags: ["AttackOnEntry"],
    auras: [
      {
        side: "own",
        selfOnly: 1,
        forceDelta: 1,
        condition: {
          kind: "controls-named-card",
          nameWord: "draco",
          kindFlags: ["Ally"],
          side: "own",
          count: 3,
        },
      },
    ],
  },
  original: {
    kind: "ally",
    printedKeywords: [],
  },
  source: {
    recordId: 1438,
    torSlug: "draco-sangre",
    catalogueName: "draco sangre",
    unityArtworkId: 562,
  },
} satisfies IMyloCardEntry;

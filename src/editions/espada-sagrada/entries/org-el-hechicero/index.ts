import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "091",
  name: {
    en: "Org the Sorcerer",
    es: "Org el Hechicero",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "courtier",
  cost: 2,
  force: 0,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "modify-force"],
  abilityNotes: [
    "During the Talisman war, optionally pay 2 Gold to set an opposing Ally's Force to 0 through turn end.",
  ],
  abilityTextEs:
    "En guerra de Talismanes, puedes pagar 2 de oro para que un Aliado oponente tenga fuerza 0 hasta el final del turno.",
  flavorText:
    "El hechicero, una vez compañero de Merlín a sobrevivido a horribles heridas, y ahora sirve a sus amos como un fiel lacayo.",
  rules: {
    forceModifiers: [
      {
        condition: "self-if-alone",
        amount: 0,
        lineage: "none",
        grantedCardFlags: ["Flash"],
      },
    ],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "set-force",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
      usesPerTurn: 50,
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 1367,
    torSlug: "org-el-hechicero",
    catalogueName: "org el hechicero",
    unityArtworkId: 491,
  },
} satisfies IMyloCardEntry;

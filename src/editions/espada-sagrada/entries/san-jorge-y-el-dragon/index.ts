import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "114",
  name: {
    en: "Saint George and the Dragon",
    es: "San Jorge y el Dragón",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "Through turn end, give one Ally 1 Force for each Dragon the opponent controls.",
  ],
  abilityTextEs:
    "Por cada Dragón de tu oponente, un Aliado gana + 1 de fuerza hasta el final del turno.",
  flavorText:
    "El grito de caballería, la inspiración de cada héroe: la justicia sobre la tiranía.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          dynamicAmount: "opposing-lineage-count",
          dynamicMultiplier: 1,
          dynamicLineage: "dragon",
        },
      ],
    },
  ],
  source: {
    recordId: 1390,
    torSlug: "san-jorge-y-el-dragon",
    catalogueName: "san jorge y el dragon",
    unityArtworkId: 514,
  },
} satisfies IMyloCardEntry;

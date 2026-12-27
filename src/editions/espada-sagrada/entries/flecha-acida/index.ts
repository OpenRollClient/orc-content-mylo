import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "117",
  name: {
    en: "Acid Arrow",
    es: "Flecha Ácida",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy", "draw"],
  abilityNotes: [
    "Destroy an opposing Ally whose Force is at most 2.",
    "Then draw 1.",
  ],
  abilityTextEs:
    "Destruye un Aliado oponente de fuerza 2 o menor. Luego roba 1 carta.",
  flavorText:
    "Morgana también a creado sus propios hechizos, y al igual que a su némesis, le encanta enseñarlo frente a los hechiceros más débiles.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy-opponent-ally",
          amount: 1,
          maxTargetForce: 2,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  source: {
    recordId: 1393,
    torSlug: "flecha-cida",
    catalogueName: "flecha cida",
    unityArtworkId: 517,
  },
} satisfies IMyloCardEntry;

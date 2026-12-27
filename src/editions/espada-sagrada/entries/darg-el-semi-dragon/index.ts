import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "090",
  name: {
    en: "Darg the Half-Dragon",
    es: "Darg el Semi Dragón",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "modify-force"],
  abilityNotes: [
    "During your vigil, up to 3 times per turn optionally pay 1 Gold for a 1 Force bonus through turn end.",
  ],
  abilityTextEs:
    "En tu fase de vigilia y hasta 3 veces por turno, puedes pagar 1 de oro para que Darg, El Semi Dragón, gane + 1 a la fuerza hasta el final del turno.",
  flavorText:
    "En las montañas de Escocia, corriendo junto a los lobos, entrenándose como un guerrero Picto, una criatura única espera por su momento.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      usesPerTurn: 3,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1366,
    torSlug: "darg-el-semi-dragon",
    catalogueName: "darg el semi dragon",
    unityArtworkId: 490,
  },
} satisfies IMyloCardEntry;

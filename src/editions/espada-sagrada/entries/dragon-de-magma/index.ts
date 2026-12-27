import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "016",
  name: {
    en: "Magma Dragon",
    es: "Dragón de Magma",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: ["On entry, destroy an opposing Ally."],
  abilityTextEs:
    "Cuando Dragón de Magma entra en juego, destruye un Aliado oponente.",
  flavorText:
    "La tierra está enferma y su enfermedad se llama humanidad, entonces él será la cura.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy-opponent-ally",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1292,
    torSlug: "dragon-de-magma",
    catalogueName: "dragon de magma",
    unityArtworkId: 416,
  },
} satisfies IMyloCardEntry;

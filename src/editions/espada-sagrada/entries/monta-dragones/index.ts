import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "095",
  name: {
    en: "Dragon Rider",
    es: "Monta Dragones",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["mill"],
  abilityNotes: [
    "When destroyed, mill the opponent's Castle by this Ally's Force.",
  ],
  abilityTextEs:
    "Si es destruido, tu oponente debe botar tantas cartas como fuerza tenga Monta Dragones.",
  flavorText:
    "Algunos Pictos han sido elegidos para montar a lomo de Wyvern, un ataque aéreo es la mejor estrategia.",
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent-by-destroyed-force",
          amount: 0,
        },
      ],
    },
  ],
  source: {
    recordId: 1371,
    torSlug: "monta-dragones",
    catalogueName: "monta dragones",
    unityArtworkId: 495,
  },
} satisfies IMyloCardEntry;

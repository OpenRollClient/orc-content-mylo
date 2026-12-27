import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "067",
  name: {
    en: "Tier-Na-Oge",
    es: "Tier-Na-Oge",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Tier-na.oge esté en juego, tus Aliados Indestructibles no pueden ser desterrados.",
  flavorText: "El país bajo el mar es el mágico hogar de los seres infinitos.",
  behavior: [],
  rules: {
    auras: [
      {
        side: "own",
        kindFlags: ["Ally"],
        requiresFlags: ["Indestructible"],
        cardFlags: ["Unbanishable"],
      },
    ],
  },
  source: {
    recordId: 8924,
    torSlug: "tier_-_na_-_oge",
    catalogueName: "tier-na-oge",
  },
} satisfies IMyloCardEntry;

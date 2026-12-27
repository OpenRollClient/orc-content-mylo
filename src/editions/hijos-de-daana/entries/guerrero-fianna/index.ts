import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "105",
  name: {
    en: "Guerrero Fianna",
    es: "Guerrero Fianna",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 0,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia paga un Oro por cada Aliado declarado atacante.",
  flavorText:
    "Un grito de guerra suena en el espacio eterno, ni los dioses quedarán indiferentes ante su poder.",
  behavior: [],
  rules: {
    auras: [
      {
        side: "own",
        kindFlags: ["Ally"],
        attackGold: 1,
      },
    ],
  },
  source: {
    recordId: 8962,
    torSlug: "guerrero_fianna",
    catalogueName: "guerrero fianna",
  },
} satisfies IMyloCardEntry;

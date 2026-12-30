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
  abilityFamilies: ["resource-cost", "attack-or-block"],
  abilityNotes: [
    "Daana Anniversary. Each friendly copy charges one Gold only on attacks by this name.",
  ],
  abilityTextEs: "En tu Fase de Vigilia paga un Oro por cada Aliado declarado atacante.",
  flavorText:
    "Un grito de guerra suena en el espacio eterno, ni los dioses quedarán indiferentes ante su poder.",
  rules: {
    auras: [
      {
        side: "own",
        kindFlags: ["Ally"],
        attackGold: 1,
        cardNameKey: "guerrero-fianna",
      },
    ],
  },
  source: {
    recordId: 8962,
    torSlug: "guerrero_fianna",
    catalogueName: "guerrero fianna",
  },
} satisfies IMyloCardEntry;

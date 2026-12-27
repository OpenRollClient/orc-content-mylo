import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "203",
  name: {
    en: "Bas-Pef",
    es: "Bas-Pef",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Por cada Aliado de raza Sacerdote que tengas en tu Cementerio, tu oponente debe botar 1 carta de su Mazo Castillo.",
  flavorText:
    "Mi nombre es dolor, y con mucho gusto lo compartiré contigo. Malditos seas Ra, que te has llevado a la tumba a todos mis sacerdotes, dejandome en soledad con el infinito.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 0,
          dynamicAmount: "own-zone-card-count",
          dynamicLineage: "priest",
          dynamicZones: ["Graveyard"],
          dynamicKindFlags: ["Ally"],
        },
      ],
    },
  ],
  source: {
    recordId: 1951,
    torSlug: "bas-pef",
    catalogueName: "bas-pef",
  },
} satisfies IMyloCardEntry;

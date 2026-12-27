import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "073",
  name: {
    en: "Avalon",
    es: "Avalon",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes robar tantas cartas como Aliados tengas en juego.",
  flavorText: "La isla de las hadas, donde descansará el rey de Inglaterra.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 0,
          fromZones: "castle",
          dynamicAmount: "own-ally-count",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 8930,
    torSlug: "avalon",
    catalogueName: "avalon",
  },
} satisfies IMyloCardEntry;

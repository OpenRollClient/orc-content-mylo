import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "197",
  name: {
    en: "Luz Esmeralda",
    es: "Luz Esmeralda",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Daana gana 2 a la fuerza hasta la Fase Final.",
  flavorText:
    "Que mi luz te guíe, dijo la diosa Danaan, luego el camino fue brillante y no tuvimos razón de temer.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
            cardNameKey: "daana",
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 9054,
    torSlug: "luz_esmeralda",
    catalogueName: "luz esmeralda",
  },
} satisfies IMyloCardEntry;

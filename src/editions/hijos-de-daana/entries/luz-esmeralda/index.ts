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
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "draw"],
  abilityNotes: [
    "Toolkit 2026 20/32. Lower one Ally's Force by two for this turn. You may then draw one card.",
  ],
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
          amount: -2,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          duration: "turn",
        },
      ],
    },
    {
      trigger: "enter",
      goldCost: 0,
      optional: 1,
      operations: [{ kind: "draw", amount: 1 }],
    },
  ],
  source: {
    recordId: 9054,
    torSlug: "luz_esmeralda",
    catalogueName: "luz esmeralda",
  },
} satisfies IMyloCardEntry;

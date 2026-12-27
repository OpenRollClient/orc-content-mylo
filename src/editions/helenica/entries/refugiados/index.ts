import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "121",
  name: {
    en: "Refugiados",
    es: "Refugiados",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "En respuesta a finalizar tu turno, puedes agrupar un Aliado",
  flavorText:
    "Desde el oriente llegan quienes escapan de los terribles Persas.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Attack"],
          },
        },
      ],
      responseTriggers: ["final-phase"],
      triggerFilter: {
        side: "own",
      },
    },
  ],
  source: {
    recordId: 1633,
    torSlug: "refugiados",
    catalogueName: "refugiados",
  },
} satisfies IMyloCardEntry;

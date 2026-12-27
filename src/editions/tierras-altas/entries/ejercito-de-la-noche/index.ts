import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "258",
  name: {
    en: "Ejercito de la Noche",
    es: "Ejercito de la Noche",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Destruye 1 carta Indestructible que no sea una carta Oro. En la Fase Final, roba 1 carta.",
  flavorText:
    "Se han levantado, los no muertos de las tierras altas, conducidos por los magos oscuros y los hechiceros del norte : sólo un grupo de campeones detendrá este río de maldad.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          select: 1,
          target: {
            side: "any",
            area: "single",
            flags: ["AnyNonGold"],
            lineage: "none",
            kindFlags: ["AnyNonGold"],
            indestructibleOnly: 1,
          },
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
          timing: "turn-end",
        },
      ],
    },
  ],
  source: {
    recordId: 9115,
    torSlug: "ejercito_de_la_noche",
    catalogueName: "ejercito de la noche",
  },
} satisfies IMyloCardEntry;

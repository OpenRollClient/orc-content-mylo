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
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy", "cancel-or-suppress", "draw"],
  abilityNotes: ["Silence and destroy an indestructible non-Gold. The final draw is optional."],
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
          kind: "suppress-abilities",
          amount: 1,
          select: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["AnyNonGold"],
            kindFlags: ["AnyNonGold"],
            indestructibleOnly: 1,
          },
          duration: "turn",
        },
        {
          kind: "destroy",
          amount: 1,
          binding: "selection",
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["AnyNonGold"],
            kindFlags: ["AnyNonGold"],
          },
        },
        { kind: "draw", amount: 1, fromZones: ["Castle"], timing: "turn-end", optional: 1 },
      ],
    },
  ],
  source: {
    recordId: 9115,
    torSlug: "ejercito_de_la_noche",
    catalogueName: "ejercito de la noche",
  },
} satisfies IMyloCardEntry;

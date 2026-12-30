import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "196",
  name: {
    en: "Sacerdotiza Corrupta",
    es: "Sacerdotiza Corrupta",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["banish", "draw"],
  abilityNotes: ["Ra #329. Banish a Priest on either side and optionally draw one card."],
  abilityTextEs: "Destruye un Aliado de raza Sacerdote en juego.",
  flavorText:
    "Manchaste tu hogar, tu posición protectora de Selkis. Tomaste el veneno del escorpión cuando debiste sólo tomar su sabiduría. Ahora quieres que todos tomemos tu camino.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "priest",
            flags: [],
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            { label: "skip-draw", operations: [] },
            { label: "draw-1", operations: [{ kind: "draw", amount: 1, fromZones: ["Castle"] }] },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 1944,
    torSlug: "sacerdotiza-corrupta",
    catalogueName: "sacerdotiza corrupta",
  },
} satisfies IMyloCardEntry;

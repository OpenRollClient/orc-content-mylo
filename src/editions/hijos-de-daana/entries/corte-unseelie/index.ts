import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "052",
  name: {
    en: "Corte Unseelie",
    es: "Corte Unseelie",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a la declaración de bloqueo, juega Corte Unseelie para que los Aliados atacantes pierdan 1 a la fuerza.",
  flavorText:
    "Los señores de la noche llenan los bosques con sus malignos cantos.",
  rules: {
    flags: ["BattleOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: -1,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 8909,
    torSlug: "corte_unseelie",
    catalogueName: "corte unseelie",
  },
} satisfies IMyloCardEntry;

import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "217",
  name: {
    en: "Penhros-Feilw",
    es: "Penhros-Feilw",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Guerra de Talismanes y una vez por turno, puedes pagar 2 de Oro para que uno de tus Aliados gane 1 a la fuerza.",
  flavorText:
    "¿Que la luna es imprecisa? ¡Falso! Yo puedo calcular sus movimientos y adivinar sus viajes eternos.",
  rules: {
    flags: ["Flash"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [],
      condition: {
        kind: "during-vigil",
      },
    },
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 9074,
    torSlug: "penhros_-_feilw",
    catalogueName: "penhros-feilw",
  },
} satisfies IMyloCardEntry;

import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "146",
  name: {
    en: "Hogar de Paz",
    es: "Hogar de Paz",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Guerra de Talismanes puedes pagar 3 de Oro para agrupar uno de tus Aliados atacantes.",
  flavorText:
    "El hogar de los Elfos Blancos, los Daiones Sidhe, acoge a aquellos que escapan de la guerra y la destrucción.",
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
      goldCost: 3,
      operations: [
        {
          kind: "regroup-card",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
        },
      ],
      usesPerTurn: 50,
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 9003,
    torSlug: "hogar_de_paz",
    catalogueName: "hogar de paz",
  },
} satisfies IMyloCardEntry;

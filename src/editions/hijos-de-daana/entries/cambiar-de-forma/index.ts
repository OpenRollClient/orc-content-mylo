import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "042",
  name: {
    en: "Cambiar de Forma",
    es: "Cambiar de Forma",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "draw"],
  abilityNotes: ["Leyendas PB 4.0 p. 76. Give your Allies +2 Force this turn. Draw two cards even if you control no Allies."],
  abilityTextEs:
    "Tus Aliados de raza Faeries ganan 2 a la fuerza hasta la Fase Final.",
  flavorText:
    "Todos los bendecidos pueden cambiar su apariencia… ser una araña, un halcón o un gigante.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
        { kind: "draw", amount: 2, fromZones: "castle" },
      ],
    },
  ],
  source: {
    recordId: 8899,
    torSlug: "cambiar_de_forma",
    catalogueName: "cambiar de forma",
  },
} satisfies IMyloCardEntry;

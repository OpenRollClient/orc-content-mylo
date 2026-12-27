import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "011",
  name: {
    en: "Fantasmas del Desierto",
    es: "Fantasmas del Desierto",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Guerra de Talismanes, todos los aliados en juego tienen fuerza 1 y no pueden recibir bonos de fuerza hasta el final del turno.",
  flavorText:
    "Miles quedan en el camino, sus voces yacen en el viento, perdidas, vanas, como esperanzas rotas en un universo cruel e indiferente.",
  rules: {
    flags: ["BattleOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "set-force",
          amount: 1,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 8740,
    torSlug: "fantasmas_del_desierto",
    catalogueName: "fantasmas del desierto",
  },
} satisfies IMyloCardEntry;

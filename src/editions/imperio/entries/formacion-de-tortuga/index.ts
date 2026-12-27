import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "050",
  name: {
    en: "Formacion de Tortuga",
    es: "Formacion de Tortuga",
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
    "En respuesta a declarar tu ataque, por cada Aliado declarado atacante, tu oponente debe botar 2 cartas.",
  flavorText: "Impenetrable, segura y destructiva.",
  rules: {
    flags: ["BattleOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 0,
          dynamicAmount: "total-attacker-count",
          dynamicMultiplier: 2,
        },
      ],
      condition: {
        kind: "min-zone-count",
        count: 1,
        kindFlags: ["Ally"],
        zones: ["Attack"],
        side: "own",
      },
    },
  ],
  source: {
    recordId: 8843,
    torSlug: "formacion_de_tortuga",
    catalogueName: "formacion de tortuga",
  },
} satisfies IMyloCardEntry;

import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "035",
  name: {
    en: "Espada Templaria",
    es: "Espada Templaria",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Espada Templaria puede portar un arma extra. En Guerra de Talismanes puedes desterrar Espada Tmplaria para que tu oponente bote de su Mazo Castillo tantas cartas como fuerza tenga su portador.",
  flavorText:
    "Corta el aire, espada mía, contigo llegaré hasta el mismo infierno, de ser necesario.",
  rules: {
    weaponCapacityBonus: 1,
    forceModifiers: [
      {
        condition: "self-if-alone",
        amount: 0,
        lineage: "none",
        grantedCardFlags: ["Flash"],
      },
    ],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 0,
          dynamicAmount: "bearer-force",
        },
        {
          kind: "banish",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["AnyNonGold", "SelfOnly"],
            zones: ["Attached"],
            kindFlags: ["Weapon"],
          },
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 8764,
    torSlug: "espada_templaria",
    catalogueName: "espada templaria",
  },
} satisfies IMyloCardEntry;

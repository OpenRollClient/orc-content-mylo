import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "189",
  name: {
    en: "Dardos de Montu",
    es: "Dardos de Montu",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Guerra de Talismanes, juega Dardos de Montu y bota 2 cartas para que tu oponente bote 4 cartas de su Mazo Castillo.",
  flavorText:
    "Mis dardos son la energía del sol, puedo cruzar la dura piel de Apophis con mi Ka, gracias al padre Ra.",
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
          amount: 4,
        },
      ],
      activationCosts: [
        {
          kind: "mill-self",
          amount: 2,
        },
      ],
    },
  ],
  source: {
    recordId: 1937,
    torSlug: "dardos-de-montu",
    catalogueName: "dardos de montu",
  },
} satisfies IMyloCardEntry;

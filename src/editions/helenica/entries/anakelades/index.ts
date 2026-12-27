import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "197",
  name: {
    en: "Anakelades",
    es: "Anakelades",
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
    "En Guerra de Talismánes, uno de tus Aliados gana 2 a la fuerza hasta el final del turno.",
  flavorText: "Los burros mágicos acarrean mil veces su propio peso.",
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
          amount: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 1709,
    torSlug: "anakelades",
    catalogueName: "anakelades",
  },
} satisfies IMyloCardEntry;

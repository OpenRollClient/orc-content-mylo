import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "030",
  name: {
    en: "Hermano Lazarus",
    es: "Hermano Lazarus",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puedes Destruir a Hermano Lazarus para robar 2 cartas de tu Mazo Castillo.",
  flavorText:
    "Oscuros so los presagios de Lazarus, pero más temibles aún son los demonios que ha contemplado y el secreto que esconde en las inmensidades del desierto.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 8759,
    torSlug: "hermano_lazarus",
    catalogueName: "hermano lazarus",
  },
} satisfies IMyloCardEntry;

import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "052",
  name: {
    en: "Hombre De Piedra",
    es: "Hombre De Piedra",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["mill", "restrict-actions", "protection", "discard", "resource-cost"],
  abilityNotes: [],
  rules: { auras: [{ side: "own", cardNameKey: "hombre-de-piedra", uniqueInPlay: 1 }] },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        { kind: "mill-opponent", amount: 1, dynamicAmount: "own-ally-count", dynamicBase: -1 },
      ],
      usesPerTurn: 1,
      condition: { kind: "during-vigil" },
    },
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "discard-cards",
          amount: 1,
          select: 1,
          asCost: 1,
          fromZones: ["Hand"],
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
        },
        { kind: "prevent-effect", amount: 1, duration: "immediate", preventKind: "destruction" },
      ],
      unlimitedUses: 1,
      responseSelfOnly: 1,
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    legacyId: "hombre_de_piedra_el_reto",
    catalogueName: "HOMBRE DE PIEDRA",
  },
} satisfies IMyloLocalCardEntry;

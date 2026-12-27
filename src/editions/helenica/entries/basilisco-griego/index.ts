import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "180",
  name: {
    en: "Basilisco Griego",
    es: "Basilisco Griego",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Guerra de Talismánes, puedes pagar 3 de oro para que un Aliado oponente no pueda atacar o bloquear.",
  flavorText: "El monstruoso animal congela con su mirada a los incautos.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          protectionFlags: ["CannotAttack", "CannotBlock"],
        },
      ],
      usesPerTurn: 10,
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 1692,
    torSlug: "basilisco-griego",
    catalogueName: "basilisco griego",
  },
} satisfies IMyloCardEntry;

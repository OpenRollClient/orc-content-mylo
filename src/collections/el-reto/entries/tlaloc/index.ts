import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "135",
  name: {
    en: "Tlaloc",
    es: "Tlaloc",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["play-permission", "mill"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "while-in-graveyard",
      goldCost: 2,
      unlimitedUses: 1,
      condition: { kind: "during-vigil" },
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          fromZones: ["Graveyard"],
          toZone: "defense",
          placement: "free-play",
        },
      ],
    },
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [{ kind: "mill-opponent", amount: 1 }],
    },
  ],
  source: {
    legacyId: "tlaloc_el_reto",
    catalogueName: "TLALOC",
  },
} satisfies IMyloLocalCardEntry;

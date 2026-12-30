import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "010",
  name: {
    en: "Grifo",
    es: "Grifo",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 0,
  force: 3,
  printedKeywords: ["Unblockable"],
  abilityFamilies: ["attack-or-block", "move-or-reorder"],
  abilityNotes: [],
  rules: { flags: ["Unblockable"] },
  behavior: [
    {
      trigger: "self-deals-castle-damage",
      goldCost: 0,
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
          fromZones: ["Attack"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
    },
  ],
  source: {
    legacyId: "grifo_el_reto",
    catalogueName: "GRIFO",
  },
} satisfies IMyloLocalCardEntry;

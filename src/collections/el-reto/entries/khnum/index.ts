import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "044",
  name: {
    en: "Khnum",
    es: "Khnum",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [],
  source: {
    legacyId: "khnum_el_reto",
    catalogueName: "KHNUM",
  },
  rules: {
    flags: ["AttackOnEntry"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: [],
          },
          duration: "turn",
          cardFlags: ["Unblockable"],
        },
      ],
    },
  ],
} satisfies IMyloLocalCardEntry;

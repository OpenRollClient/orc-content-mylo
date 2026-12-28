import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "137",
  name: {
    en: "Odiseo",
    es: "Odiseo",
  },
  kind: "ally",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [
    "Each Odiseo gains one Force on entry for its current stay in play. Two or more under the same controller make those copies unblockable until the count falls below two.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          duration: "permanent",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: ["SelfOnly"],
          },
        },
      ],
    },
  ],
  rules: {
    auras: [
      {
        side: "own",
        kindFlags: ["Ally"],
        cardNameKey: "odiseo",
        cardFlags: ["Unblockable"],
        condition: {
          kind: "copies-in-play",
          cardNameKey: "odiseo",
          count: 2,
        },
      },
    ],
  },
  source: {
    legacyId: "odiseo_el_reto",
    catalogueName: "ODISEO",
  },
} satisfies IMyloLocalCardEntry;

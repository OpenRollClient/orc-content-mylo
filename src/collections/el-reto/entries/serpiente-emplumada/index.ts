import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "099",
  name: {
    en: "Serpiente Emplumada",
    es: "Serpiente Emplumada",
  },
  kind: "ally",
  lineage: "beast",
  rarity: "courtier",
  cost: 1,
  force: 1,
  printedKeywords: ["Unblockable"],
  abilityFamilies: ["attack-or-block", "modify-force"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      condition: {
        kind: "min-zone-count",
        zones: ["Attack"],
        side: "own",
        lineage: "beast",
        count: 2,
      },
      operations: [
        {
          kind: "modify-turn-force",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: ["SelfOnly"],
          },
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "serpiente_emplumada_el_reto",
    catalogueName: "SERPIENTE EMPLUMADA",
  },
} satisfies IMyloLocalCardEntry;

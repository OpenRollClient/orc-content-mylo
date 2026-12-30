import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "105",
  name: {
    en: "Kel-essuf",
    es: "Kel-essuf",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal", "move-or-reorder", "play-permission"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "top-n-branch",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: [],
          },
          matchZone: "defense",
          matchPlacement: "free-play",
          invokeTrigger: "enter",
          missZone: "graveyard",
        },
      ],
    },
  ],
  source: {
    legacyId: "kel-essuf_el_reto",
    catalogueName: "KEL-ESSUF",
  },
} satisfies IMyloLocalCardEntry;

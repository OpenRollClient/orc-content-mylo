import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "149",
  name: {
    en: "Kelpie",
    es: "Kelpie",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "Mythos uses Shadow for the vampire role in local edition 057. Only Vampiro (017) has that printed lineage.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 3,
          target: {
            side: "own",
            area: "single",
            lineage: "shadow",
            flags: [],
            kindFlags: ["Ally"],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "kelpie_el_reto",
    catalogueName: "KELPIE",
  },
} satisfies IMyloLocalCardEntry;

import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "121",
  name: {
    en: "Hades",
    es: "Hades",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["temporary-control"],
  abilityNotes: [
    "Target one ally you control, then choose an eligible opposing ally. Control and attached weapons change sides together without a new entry. The exchange has no turn limit. Each card returns to its owner when it leaves play.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "steal-control",
          amount: 1,
          exchangeControl: 1,
          duration: "permanent",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "hades_el_reto",
    catalogueName: "HADES",
  },
} satisfies IMyloLocalCardEntry;

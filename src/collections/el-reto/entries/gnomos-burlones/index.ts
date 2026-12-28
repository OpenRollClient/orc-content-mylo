import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "020",
  name: {
    en: "Gnomos Burlones",
    es: "Gnomos Burlones",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 0,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: [
    "In Mythos, resolve this once on entry. Choose one ally in play on either side, including this ally.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          select: 1,
          target: {
            side: "any",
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
    legacyId: "gnomos_burlones_el_reto",
    catalogueName: "GNOMOS BURLONES",
  },
} satisfies IMyloLocalCardEntry;

import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "067",
  name: {
    en: "Anubis",
    es: "Anubis",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: 0,
  printedKeywords: ["Unique"],
  abilityFamilies: ["destroy", "move-or-reorder", "uniqueness"],
  abilityNotes: [
    "In Mythos, destroy this ally to return a different ally from your Graveyard to your defense line. Only allies can return. Moving a card this way does not replay its entry ability.",
  ],
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          select: 1,
          fromZones: "graveyard",
          toZone: "defense",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: ["ExcludeSelf"],
          },
        },
      ],
      activationCosts: [
        {
          kind: "destroy-self",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    legacyId: "anubis_el_reto",
    catalogueName: "ANUBIS",
  },
} satisfies IMyloLocalCardEntry;

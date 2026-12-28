import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "037",
  name: {
    en: "Sirenas",
    es: "Sirenas",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["mill", "restrict-actions"],
  abilityNotes: [
    "Mythos activation once per turn. Mill two of your own cards to stop one opposing ally from attacking or blocking for this turn.",
  ],
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "mill-self",
          amount: 2,
        },
      ],
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          protectionFlags: ["CannotAttack", "CannotBlock"],
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "sirenas_el_reto",
    catalogueName: "SIRENAS",
  },
} satisfies IMyloLocalCardEntry;

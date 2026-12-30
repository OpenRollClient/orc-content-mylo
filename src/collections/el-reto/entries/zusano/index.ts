import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "124",
  name: {
    en: "Zusano",
    es: "Zusano",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 5,
  force: 2,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "weapon-attachment", "resource-cost"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
    costModifiers: [
      {
        side: "own",
        kindFlags: ["Weapon"],
        lineage: "none",
        amount: 0,
        setCost: 0,
        equippingSource: 1,
        condition: { kind: "has-attached-weapon", negated: 1 },
      },
    ],
  },
  source: {
    legacyId: "zusano_el_reto",
    catalogueName: "ZUSANO",
  },
} satisfies IMyloLocalCardEntry;

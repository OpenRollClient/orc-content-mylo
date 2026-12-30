import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "154",
  name: {
    en: "Rey Arturo",
    es: "Rey Arturo",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block", "modify-force"],
  abilityNotes: [],
  rules: { forceModifiers: [{ condition: "own-lineage", amount: 1, lineage: "knight" }] },
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "knight",
            flags: ["RequiresAttacking", "ExcludeSelf"],
            kindFlags: ["Ally"],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "rey_arturo_el_reto",
    catalogueName: "REY ARTURO",
  },
} satisfies IMyloLocalCardEntry;

import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "287",
  name: {
    en: "Philometor",
    es: "Philometor",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puedes destruir a Philometor para subir a la Mano uno de tus Aliados.",
  flavorText:
    "Ptolomeo VI dejó Egipto disfrazado de mendigo, vivió como un trabajador en Roma hasta que su pueblo le rogó que retomara el poder.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["ExcludeSelf"],
          },
          fromZones: ["InPlay"],
          toZone: "hand",
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 9274,
    torSlug: "philometor",
    catalogueName: "philometor",
  },
} satisfies IMyloCardEntry;

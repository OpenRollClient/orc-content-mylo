import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "253",
  name: {
    en: "Oraculo de Botu",
    es: "Oraculo de Botu",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Sólo una vez por turno, puedes pagar 1 Oro para agrupar uno de tus Oros.",
  flavorText:
    "Soy la protectora de la familia real, nadie negará el poder del Faraón mientras el poder de la vida corra por mis venas.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "regroup-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Paid"],
            kindFlags: ["Gold"],
          },
        },
      ],
      usesPerTurn: 1,
      optional: 1,
    },
  ],
  source: {
    recordId: 9240,
    torSlug: "oraculo_de_botu",
    catalogueName: "oraculo de botu",
  },
} satisfies IMyloCardEntry;

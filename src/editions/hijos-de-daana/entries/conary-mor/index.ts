import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "108",
  name: {
    en: "Conary Mor",
    es: "Conary Mor",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 2,
  force: 0,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia puedes pagar 2 de Oro para que un Oro pierda su habilidad hasta la Fase Final.",
  flavorText:
    "Nadie fue tan justo, tan amado, pero el destino es cruel para algunos hombres.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["GoldPlay"],
            kindFlags: ["Gold"],
          },
          duration: "turn",
        },
      ],
      usesPerTurn: 50,
    },
  ],
  source: {
    recordId: 8965,
    torSlug: "conary_mor",
    catalogueName: "conary mor",
  },
} satisfies IMyloCardEntry;

import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "048",
  name: {
    en: "Invocar Luz",
    es: "Invocar Luz",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Guerra de Talismánes, genera 2 oros para ambos jugadores hasta el final del turno. Carta única.",
  flavorText:
    "Brilla desde mi interior, aleja a los fantasmas de la noche y a los miedos del futuro.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 2,
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
          },
        },
        {
          kind: "generate-gold",
          amount: 2,
          target: {
            side: "opposing",
            area: "all",
            flags: [],
            lineage: "none",
          },
        },
      ],
    },
  ],
  rules: {
    flags: ["BattleOnly", "Unique"],
  },
  source: {
    recordId: 1560,
    torSlug: "invocar-luz",
    catalogueName: "invocar luz",
  },
} satisfies IMyloCardEntry;

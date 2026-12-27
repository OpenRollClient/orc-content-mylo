import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "075",
  name: {
    en: "Gobniu",
    es: "Gobniu",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Gobniu entra en juego, puedes buscar un Arma en tu Mazo Castillo y ponerla en tu mano.",
  flavorText:
    "Un herrero pordigioso ha de crear las poderosas armas que los campeones deben portar.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Weapon"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 8932,
    torSlug: "gobniu",
    catalogueName: "gobniu",
  },
} satisfies IMyloCardEntry;

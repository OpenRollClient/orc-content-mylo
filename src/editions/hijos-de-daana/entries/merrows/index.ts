import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "159",
  name: {
    en: "Merrows",
    es: "Merrows",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 5,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Merrows entra en juego, puedes buscar un Arma en tu Mazo Castillo y ponerla en juego sin pagar su coste.",
  flavorText: "En las orillas de los ríos cazan a su presa favorita: incautos.",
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
          toZone: "support",
          placement: "free-play",
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9016,
    torSlug: "merrows",
    catalogueName: "merrows",
  },
} satisfies IMyloCardEntry;

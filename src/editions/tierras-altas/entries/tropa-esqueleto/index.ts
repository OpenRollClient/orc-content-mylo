import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "336",
  name: {
    en: "Tropa Esqueleto",
    es: "Tropa Esqueleto",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Tropa Esqueleto entra en juego, puedes buscar otra copia de Tropa Esqueleto en tu Mazo Castillo y ponerla en juego sin pagar su coste.",
  flavorText:
    "Bueno, si bien no son muy fuertes, imagínate una tropa con dos centenas de ellos.",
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
            flags: ["MatchSelfName"],
            zones: ["Castle"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Castle"],
          toZone: "defense",
          placement: "free-play",
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9193,
    torSlug: "tropa_esqueleto",
    catalogueName: "tropa esqueleto",
  },
} satisfies IMyloCardEntry;

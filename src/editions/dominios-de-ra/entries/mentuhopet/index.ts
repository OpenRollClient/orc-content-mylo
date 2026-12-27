import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "092",
  name: {
    en: "Mentuhopet",
    es: "Mentuhopet",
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
    "Cuando Mentuhopet entra en juego, puedes pagar 2 Oros para buscar una carta de Aliado de coste 2 o menos en tu Mazo Castillo y ponerla en juego sin pagar su coste.",
  flavorText:
    "Expulsó a los beduinos de su territorio, fundó en Tebas la capital, un hombre debe fundar su propio suelo, llamar a sus propios dioses y beber de su propio río.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 2,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          fromZones: ["Castle"],
          toZone: "defense",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            maxCost: 2,
          },
          placement: "free-play",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1840,
    torSlug: "mentuhopet",
    catalogueName: "mentuhopet",
  },
} satisfies IMyloCardEntry;

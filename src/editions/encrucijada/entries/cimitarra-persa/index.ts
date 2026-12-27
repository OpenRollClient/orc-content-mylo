import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "364",
  name: {
    en: "Cimitarra Persa",
    es: "Cimitarra Persa",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Cimitarra Persa entra en juego, puedes buscar una copia de esta carta y ponerla en juego sin pagar su coste. El Portador gana 2 a la fuerza.",
  flavorText:
    "Esta hoja es moderna y sólida, el futuro llegará desde el oriente.",
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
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
            kindFlags: ["Weapon"],
          },
          fromZones: ["Castle"],
          toZone: "attached",
          placement: "free-play",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 9351,
    torSlug: "cimitarra_persa",
    catalogueName: "cimitarra persa",
  },
} satisfies IMyloCardEntry;

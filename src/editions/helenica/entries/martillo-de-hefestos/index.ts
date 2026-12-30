import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "066",
  name: {
    en: "Martillo de Hefestos",
    es: "Martillo de Hefestos",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "search"],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Martillo de Hefestos entra en juego, puedes buscar un arma en tu Mazo Castillo y ponerla en tu mano. Su portador gana 2 a la fuerza.",
  flavorText:
    "Si bien es usado para su trabajo, el martillo es el arma perfecta cuando se le requiere.",
  rules: {
    forceModifiers: [
      {
        condition: "allies-except-bearer",
        conditionGate: { kind: "bearer-matches", zones: ["Defense"] },
        amount: 1,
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
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Weapon"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1578,
    torSlug: "martillo-de-hefestos",
    catalogueName: "martillo de hefestos",
  },
} satisfies IMyloCardEntry;

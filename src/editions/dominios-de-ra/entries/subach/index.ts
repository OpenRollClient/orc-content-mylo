import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "201",
  name: {
    en: "Subach",
    es: "Subach",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Este turno no se puede declarar bloqueo.",
  flavorText:
    "Mi veneno te tomará, invadiremos tu sueño, te robaremos el aliento. ¡Somos los verdaderos dueños de la noche!.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "restrict-action",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          restrictionFlags: ["NoBlock"],
        },
      ],
    },
  ],
  source: {
    recordId: 1949,
    torSlug: "subach",
    catalogueName: "subach",
  },
} satisfies IMyloCardEntry;

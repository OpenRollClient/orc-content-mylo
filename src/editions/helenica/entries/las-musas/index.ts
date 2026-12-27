import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "104",
  name: {
    en: "Las Musas",
    es: "Las Musas",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Durante el turno en que Las Musas entra en juego, no se pueden jugar Talismánes.",
  flavorText:
    "Ahondando en el espíritu todo es más leve, se penetra en la lejanía que inunda el alma con el susurro de una musa.",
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
          restrictionFlags: ["NoTalismans"],
        },
      ],
    },
  ],
  source: {
    recordId: 1616,
    torSlug: "las-musas",
    catalogueName: "las musas",
  },
} satisfies IMyloCardEntry;

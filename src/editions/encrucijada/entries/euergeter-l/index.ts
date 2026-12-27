import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "286",
  name: {
    en: "Euergeter L",
    es: "Euergeter L",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes pagar 1 Oro para que Euergeter 1 sea Imbloqueable hasta la Fase Final.",
  flavorText:
    "El campeón de Egipto, tomaría el puerto más importante de Siria. Nadie dudaría de la grandeza de su estirpe.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          duration: "turn",
          cardFlags: ["Unblockable"],
        },
      ],
      usesPerTurn: 1,
      optional: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 9273,
    torSlug: "euergeter_l",
    catalogueName: "euergeter l",
  },
} satisfies IMyloCardEntry;

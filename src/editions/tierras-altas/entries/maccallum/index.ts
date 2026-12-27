import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "342",
  name: {
    en: "Maccallum",
    es: "Maccallum",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Cuando MacCallum es declarado atacante, gana 2 a la Fuerza.",
  flavorText:
    "Los seguidores del primer santo de escocia formaron el clan MacCallum. Ligados por siempre a su finaje real.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 9199,
    torSlug: "maccallum",
    catalogueName: "maccallum",
  },
} satisfies IMyloCardEntry;

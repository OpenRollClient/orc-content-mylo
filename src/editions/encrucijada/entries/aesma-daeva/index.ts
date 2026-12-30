import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "299",
  name: {
    en: "Aesma Daeva",
    es: "Aesma Daeva",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["cancel-or-suppress"],
  abilityNotes: ["Ra #198. Suppress one Gold on either side only while this Ally remains in play."],
  abilityTextEs:
    "Cuando Aesma Daeva entra en juego, elige un Oro en juego para que éste pierda su habilidad mientras Aesma Daeva esté en juego.",
  flavorText:
    "El demonio del conflicto y el dolor, amo de la destrucción. Acompañó a los grandes generales persas en sus conquistas.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["GoldPlay"],
            kindFlags: ["Gold"],
          },
          duration: "while-source-in-play",
        },
      ],
    },
  ],
  source: {
    recordId: 9286,
    torSlug: "aesma_daeva",
    catalogueName: "aesma daeva",
  },
} satisfies IMyloCardEntry;

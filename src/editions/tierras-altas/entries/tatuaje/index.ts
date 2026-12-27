import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "306",
  name: {
    en: "Tatuaje",
    es: "Tatuaje",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Juega Tatuaje para que uno de tus Aliados de Raza Sombra gane 3 a la fuerza por el resto del juego.",
  flavorText:
    "Dame la fuerza de mil guerreros, viejo chamán, la necesitaré para dominar nuestro mundo.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 3,
          target: {
            side: "own",
            area: "single",
            lineage: "shadow",
            flags: [],
          },
          duration: "permanent",
        },
      ],
    },
  ],
  source: {
    recordId: 9163,
    torSlug: "tatuaje",
    catalogueName: "tatuaje",
  },
} satisfies IMyloCardEntry;

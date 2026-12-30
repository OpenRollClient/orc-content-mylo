import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "015",
  name: {
    en: "Ulises",
    es: "Ulises",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "Helénica Aniversario #065. Permanently add one Force to other friendly Heroes already in play.",
  ],
  abilityTextEs:
    "Cuando Ulises entra en juego, todos tus Aliados de raza Héroe ganan 1 a la fuerza permanentemente.",
  flavorText: "Tuyo es el mar, tuya es la aventura, y a ti te seguiremos hasta el fin del mundo.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "hero",
            flags: ["ExcludeSelf"],
          },
          duration: "permanent",
        },
      ],
    },
  ],
  source: {
    recordId: 1527,
    torSlug: "ulises",
    catalogueName: "ulises",
  },
} satisfies IMyloCardEntry;

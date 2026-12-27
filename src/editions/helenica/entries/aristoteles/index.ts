import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "017",
  name: {
    en: "Aristoteles",
    es: "Aristoteles",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a declarar tu ataque, si Aristóteles no es declarado atacante, descarta 1 carta oponente al azar.",
  flavorText:
    "Padre del pensamiento, su única intencion es encontrar la verdad a través de la inteligencia humana.",
  behavior: [
    {
      trigger: "start-of-combat",
      goldCost: 0,
      operations: [
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
          random: 1,
          condition: {
            kind: "min-zone-count",
            count: 1,
            kindFlags: ["Ally"],
            zones: ["Attack"],
            side: "own",
          },
        },
      ],
      condition: {
        kind: "source-in-defense",
      },
    },
  ],
  source: {
    recordId: 1529,
    torSlug: "aristoteles",
    catalogueName: "aristoteles",
  },
} satisfies IMyloCardEntry;

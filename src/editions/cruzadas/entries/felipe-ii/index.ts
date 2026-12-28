import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "003",
  name: {
    en: "Felipe II",
    es: "Felipe II",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cada vez que Felipe II entre o salga del juego, destruye una carta Oro oponente (Carta Única).",
  flavorText:
    "El joven rey ha seguido a sus enemigos hasta el desierto, si tiene que haber un campeón de la fe, ese será él.",
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["GoldPlay"],
            kindFlags: ["Gold"],
          },
        },
      ],
    },
    {
      trigger: "leave",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["GoldPlay"],
            kindFlags: ["Gold"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8732,
    torSlug: "felipe_ii",
    catalogueName: "felipe ii",
  },
} satisfies IMyloCardEntry;

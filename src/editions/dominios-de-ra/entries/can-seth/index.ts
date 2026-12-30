import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "116",
  name: {
    en: "Can Seth",
    es: "Can Seth",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal", "discard"],
  abilityNotes: [
    "Ra #238. Two friendly Eternals let you inspect the opposing hand and discard one card of your choice.",
  ],
  abilityTextEs:
    "Si tienes en juego dos o más Aliados de raza Eterno, tu oponente debe mostrar su Mano y descartar una carta.",
  flavorText:
    "El perro de Seth, obedece a su amo fielmente. Los ojos del señor de la sombra son extraños y llenos de fantasmas.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "reveal-cards",
          amount: 50,
          fromZones: ["Hand"],
          target: {
            side: "opposing",
            area: "all",
            flags: ["IncludeGold"],
            lineage: "none",
            kindFlags: ["Any"],
            zones: ["Hand"],
          },
        },
        {
          kind: "discard-cards",
          amount: 1,
          select: 1,
          fromZones: ["Hand"],
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
        },
      ],
      condition: { kind: "min-own-lineage-in-play", count: 2, lineage: "eternal" },
    },
  ],
  source: {
    recordId: 1864,
    torSlug: "can-seth",
    catalogueName: "can seth",
  },
} satisfies IMyloCardEntry;

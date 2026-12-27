import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "193",
  name: {
    en: "Guardian Incesante",
    es: "Guardian Incesante",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Puedes ver dos cartas de la Mano de tu oponente al azar.",
  flavorText:
    "Con este conjuro tus secretos nunca serán violados, y lo que debe estar en la sombra se quedará ahí.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "reveal-cards",
          amount: 2,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
          },
          fromZones: ["Hand"],
          random: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9050,
    torSlug: "guardian_incesante",
    catalogueName: "guardian incesante",
  },
} satisfies IMyloCardEntry;

import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "203",
  name: {
    en: "Cantobele",
    es: "Cantobele",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["search", "play-permission", "move-or-reorder"],
  abilityNotes: [
    "Helénica Aniversario #294. Play an Ally from your graveyard without spending its printed Gold cost.",
  ],
  abilityTextEs: "Devuelve un Aliado de tu Cementerio a la Línea de Defensa.",
  flavorText: "Un canto surgió del pantano, luego, la bestia apareció para devorar a su víctima.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "defense",
          placement: "free-play",
          minCount: 1,
          maxCount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1715,
    torSlug: "cantobele",
    catalogueName: "cantobele",
  },
} satisfies IMyloCardEntry;

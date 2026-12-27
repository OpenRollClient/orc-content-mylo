import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "206",
  name: {
    en: "Alchemist",
    es: "Alquimista",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder"],
  abilityNotes: [
    "During your vigil, find a normal Gold in your Castle and move it to your reserve.",
  ],
  abilityTextEs:
    "En tu fase de vigilia, busca un oro normal en tu mazo castillo y pónlo en tu reserva.",
  flavorText:
    "Su misión: encontrar la riqueza ya sea esta material, mágica o espiritual.",
  rules: {
    flags: ["VigilOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold", "BlankGoldOnly"],
            zones: ["Castle"],
            kindFlags: ["Gold"],
          },
          fromZones: ["Castle"],
          toZone: "reserve",
          minCount: 0,
          maxCount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1482,
    torSlug: "alquimista",
    catalogueName: "alquimista",
    unityArtworkId: 606,
  },
} satisfies IMyloCardEntry;

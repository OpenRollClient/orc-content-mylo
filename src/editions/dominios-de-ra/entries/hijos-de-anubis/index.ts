import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "118",
  name: {
    en: "Hijos de Anubis",
    es: "Hijos de Anubis",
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
    "Hijos de Anubis no puede ser anulado. En tu Fase de Vigilia, elige 3 cartas de Aliado o Tótem de tu Cementerio y barájalas en tu Mazo Castillo.",
  flavorText:
    "Anubis tiene hijos mortales que caminan por la sombra profunda y preparan a los vivos en su ruta al Más Allá.",
  rules: {
    protectionFlags: ["CannotBeCountered"],
    flags: ["VigilOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 3,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally", "Totem"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 3,
          maxCount: 3,
        },
      ],
    },
  ],
  source: {
    recordId: 1866,
    torSlug: "hijos-de-anubis",
    catalogueName: "hijos de anubis",
  },
} satisfies IMyloCardEntry;

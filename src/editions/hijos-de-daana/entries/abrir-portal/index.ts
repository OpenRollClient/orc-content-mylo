import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "120",
  name: {
    en: "Abrir Portal",
    es: "Abrir Portal",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Busca Angus Og en tu Cementerio y ponlo en tu Línea de Defensa sin pagar su coste.",
  flavorText:
    "Angus sonrió, abrió un portal frente a sus ojos, miles de mundos se abrieron.",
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
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
            cardNameKey: "angus-og",
          },
          fromZones: ["Graveyard"],
          toZone: "defense",
          placement: "free-play",
        },
      ],
    },
  ],
  source: {
    recordId: 8977,
    torSlug: "abrir_portal",
    catalogueName: "abrir portal",
  },
} satisfies IMyloCardEntry;

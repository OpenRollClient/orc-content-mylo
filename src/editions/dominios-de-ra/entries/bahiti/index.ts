import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "029",
  name: {
    en: "Bahiti",
    es: "Bahiti",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia,sólo una vez por turno, puedes descartar una carta para buscar una carta del mismo tipo en tu Mazo Castillo o Cementerio y ponerla en tu Mano.",
  flavorText:
    "Sí, mi nombre significa dinero. Pero no he de darte nada, viajero. El templo de Bastet no atiende mendigos, aunque puedo ofrecer un millón de otras cosas, si tienes algo que dar a cambio.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
          },
        },
        {
          kind: "search-zone",
          amount: 1,
          fromZones: ["Castle", "Graveyard"],
          toZone: "hand",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            equalSelectedKind: 1,
          },
        },
      ],
      condition: {
        kind: "min-zone-count",
        zones: ["Hand"],
        side: "own",
        count: 1,
      },
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 1777,
    torSlug: "bahiti",
    catalogueName: "bahiti",
  },
} satisfies IMyloCardEntry;

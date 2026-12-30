import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "333",
  name: {
    en: "Urbi",
    es: "Urbi",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder", "draw"],
  abilityNotes: ["Ra #318. Exchange one hand card for a draw once per turn."],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes barajar una carta de tu Mano para robar 1 carta.",
  flavorText:
    "Noble es saza de tus ancestros, por ahora trata de sonreir a los griegos, mañana vendrá el amanecer de Egipto, y Amón estará ahí para celebrarlo.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
          fromZones: ["Hand"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 1,
          maxCount: 1,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "min-zone-count",
        count: 1,
        kindFlags: ["Any"],
        zones: ["Hand"],
        side: "own",
      },
    },
  ],
  source: {
    recordId: 9320,
    torSlug: "urbi",
    catalogueName: "urbi",
  },
} satisfies IMyloCardEntry;

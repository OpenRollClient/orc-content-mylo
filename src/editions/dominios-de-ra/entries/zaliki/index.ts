import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "104",
  name: {
    en: "Zaliki",
    es: "Zaliki",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [
    "Ra #222. When leaving play you may return an Ally with a different name from your Graveyard.",
  ],
  abilityTextEs:
    "Si Zaliki bloquea y es destruido, puedes buscar un Aliado en tu Cementerio y ponerlo en tu Mano.",
  flavorText:
    "Nacida bajo una sagrada estrella, la hermosa señora de Tebas no tiene miedo de hombre alguno. Isis está en el cielo, procura esperanzas para todos.",
  behavior: [
    {
      trigger: "leave",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          select: 1,
          optional: 1,
          fromZones: ["Graveyard"],
          toZone: "hand",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["ExcludeNamed"],
            cardNameKey: "zaliki",
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1852,
    torSlug: "zaliki",
    catalogueName: "zaliki",
  },
} satisfies IMyloCardEntry;

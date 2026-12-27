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
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Zaliki bloquea y es destruido, puedes buscar un Aliado en tu Cementerio y ponerlo en tu Mano.",
  flavorText:
    "Nacida bajo una sagrada estrella, la hermosa señora de Tebas no tiene miedo de hombre alguno. Isis está en el cielo, procura esperanzas para todos.",
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          fromZones: "graveyard",
          toZone: "hand",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          optional: 1,
        },
      ],
      condition: {
        kind: "source-blocked-this-turn",
      },
    },
  ],
  source: {
    recordId: 1852,
    torSlug: "zaliki",
    catalogueName: "zaliki",
  },
} satisfies IMyloCardEntry;

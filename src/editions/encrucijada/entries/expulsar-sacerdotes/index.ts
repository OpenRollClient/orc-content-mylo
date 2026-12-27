import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "354",
  name: {
    en: "Expulsar Sacerdotes",
    es: "Expulsar Sacerdotes",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que un Aliado active su habilidad, debe ser barajado.",
  flavorText:
    "¡Nadie se opone a Alejandro! Mucho menos una secta como ésta! ¡Seth es peor que Hades y más peligroso que los malditos Titanes! No habrá otro dios que el consagrado por el Emperador.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["AllPlay"],
          toZone: "castle",
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          binding: "pending-card",
          placement: "castle-shuffle",
        },
      ],
      responseTriggers: ["ability-activation"],
      triggerFilter: {
        side: "opposing",
        kindFlags: ["Ally"],
      },
    },
  ],
  source: {
    recordId: 9341,
    torSlug: "expulsar_sacerdotes",
    catalogueName: "expulsar sacerdotes",
  },
} satisfies IMyloCardEntry;

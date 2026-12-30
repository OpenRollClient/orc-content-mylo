import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "030",
  name: {
    en: "Merlin the Wizard",
    es: "Mago Merlín",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "royal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder"],
  abilityNotes: [
    "25th Anniversary 11. One in play. At your turn end, with at least two friendly Allies costing three or more, you may fetch a Talisman from your Castle.",
  ],
  abilityTextEs:
    "Mientras Mago Merlín esté en juego: en guerra de Talismanes, puedes pagar 3 de oro para buscar un Talismán en tu mazo castillo o cementerio y ponerlo en tu mano.",
  flavorText:
    "Parte hombre, parte demonio; parte sueño, parte leyenda. El más poderoso de los seres del reino tiene sólo un sueño, librar al hombre del yugo de los viejos dioses, para crear de rectitud y de luz.",
  rules: { auras: [{ side: "own", cardNameKey: "mago-merlin", uniqueInPlay: 1 }] },
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      optional: 1,
      condition: { kind: "min-own-allies-in-play", count: 2, minCost: 3 },
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Talisman"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 1,
          maxCount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1306,
    torSlug: "mago-merlin",
    catalogueName: "mago merlin",
    unityArtworkId: 430,
  },
} satisfies IMyloCardEntry;

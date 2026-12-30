import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "047",
  name: {
    en: "Golden Dragon",
    es: "Dragón Dorado",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: ["Unique", "Flash"],
  abilityFamilies: ["banish", "play-permission", "cancel-or-suppress", "uniqueness"],
  abilityNotes: [
    "Banish this Talisman on play. Counter a non-Gold card.",
    "The printing's rules text marks it Unique.",
  ],
  abilityTextEs:
    "Dragón Dorado puede ser jugado en cualquier momento para anular una carta. Carta Unica.",
  flavorText:
    "Algunos lo llaman leyenda, otros fantasía, pero sólo él guarda la clave de la vida eterna, alejado de los mundanales problemas de los vivos.",
  rules: {
    flags: ["Unique", "Flash"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "counter-play",
          amount: 1,
        },
      ],
      responseTriggers: ["card-play"],
      banishOnPlay: 1,
      triggerFilter: { kindFlags: ["AnyNonGold"] },
    },
  ],
  original: {
    kind: "talisman",
    printedKeywords: [],
  },
  source: {
    recordId: 1323,
    torSlug: "dragon-dorado",
    catalogueName: "dragon dorado",
    unityArtworkId: 447,
  },
} satisfies IMyloCardEntry;

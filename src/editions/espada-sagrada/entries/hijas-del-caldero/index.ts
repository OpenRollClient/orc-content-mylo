import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "182",
  name: {
    en: "Daughters of the Cauldron",
    es: "Hijas del Caldero",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["banish", "extra-turn"],
  abilityNotes: [
    "At your turn end, if you control 3 copies, optionally banish them to gain an extra turn.",
  ],
  abilityTextEs:
    "Si tienes 3 Hijas del Caldero en juego: en respuesta a finalizar tu turno, puedes desterrarlas para ganar un turno extra.",
  flavorText:
    "Las niñas de los árboles cuidan de los frutos de la primavera, sus voces son la canción de la vida.",
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["MatchSelfName"],
            zones: ["InPlay"],
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "grant-extra-turn",
          amount: 1,
        },
      ],
      optional: 1,
      condition: {
        kind: "controls-named-card",
        count: 3,
        side: "own",
        cardNameKey: "hijas-del-caldero",
      },
    },
  ],
  source: {
    recordId: 1458,
    torSlug: "hijas-del-caldero",
    catalogueName: "hijas del caldero",
    unityArtworkId: 582,
  },
} satisfies IMyloCardEntry;

import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "013",
  name: {
    en: "Josofones",
    es: "Josofones",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder", "restrict-actions", "draw"],
  abilityNotes: [
    "On entry, optionally find Sir Boores in your Castle and put him in hand.",
    "You cannot draw at turn end.",
  ],
  abilityTextEs:
    "Cuando Josofones entra en juego, puedes buscar en tu mazo castillo a Sir Boores y ponerlo en tu mano. Al final del turno, no puedes robar.",
  flavorText:
    "El Arzobispo de Inglaterra se esconde en los bosques del sur, suya es la sagrada misión de proteger el Grial.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          fromZones: "castle",
          toZone: "hand",
          minCount: 0,
          optional: 1,
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
            cardNameKey: "sir-boores",
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "restrict-action",
          amount: 1,
          restrictionFlags: ["NoDraw"],
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 1289,
    torSlug: "josofones",
    catalogueName: "josofones",
    unityArtworkId: 413,
  },
} satisfies IMyloCardEntry;

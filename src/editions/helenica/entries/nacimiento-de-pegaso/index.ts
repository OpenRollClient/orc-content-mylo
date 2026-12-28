import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "058",
  name: {
    en: "Nacimiento de Pegaso",
    es: "Nacimiento de Pegaso",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["uniqueness", "look-or-reveal", "move-or-reorder", "draw"],
  abilityNotes: [
    "Toolkit 2026 12/32. Inspect the first two cards privately. In Mythos you order the pair, keep it on top or put it at the bottom, then draw two.",
  ],
  abilityTextEs:
    "Juega Nacimiento de Pegaso para que tu oponente no pueda ver tu mano por el resto del juego.",
  flavorText:
    "El fantástico nacimiento del corcel volador, el mal puede dar paso al bien.",
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "look-and-reorder",
          amount: 2,
          fromZones: ["Castle"],
          placement: "castle-top-or-bottom",
        },
        { kind: "draw", amount: 2 },
      ],
    },
  ],
  source: {
    recordId: 1570,
    torSlug: "nacimiento-de-pegaso",
    catalogueName: "nacimiento de pegaso",
  },
} satisfies IMyloCardEntry;

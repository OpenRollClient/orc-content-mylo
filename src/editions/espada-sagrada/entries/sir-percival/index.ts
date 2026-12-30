import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "005",
  name: {
    en: "Sir Percival",
    es: "Sir Percival",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: ["On entry, shuffle an opposing Ally into its Castle."],
  abilityTextEs: "Cuando Sir Pérsival entra en juego, baraja un Aliado oponente.",
  flavorText:
    "Si lo ves a los ojos verás mil historias contadas a la luz de una fogata y el amor por una sola cosa: La Caballería.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          fromZones: ["InPlay"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
    },
  ],
  source: {
    recordId: 1281,
    torSlug: "sir-persival",
    catalogueName: "sir persival",
    unityArtworkId: 405,
  },
} satisfies IMyloCardEntry;

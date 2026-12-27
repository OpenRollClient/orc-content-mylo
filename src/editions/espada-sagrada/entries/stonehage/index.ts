import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "060",
  name: {
    en: "Stonehenge",
    es: "Stonehenge",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["cancel-or-suppress"],
  abilityNotes: [
    "Suppress the abilities of Gold cards in play while Stonehage remains in play.",
  ],
  abilityTextEs:
    "Mientras Stonehage esté en juego, los oros en juego pierden sus habilidades.",
  flavorText:
    "Antiguos Druidas dejaron sus huellas en este lugar, pero el olvido es pesado y recordar, tan sólo una esperanza.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["GoldPlay"],
            kindFlags: ["Gold"],
          },
          duration: "while-source-in-play",
        },
      ],
    },
    {
      trigger: "other-enters",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["GoldPlay"],
            kindFlags: ["Gold"],
          },
          duration: "while-source-in-play",
        },
      ],
      triggerFilter: {
        kindFlags: ["Gold"],
      },
    },
  ],
  original: {
    kind: "weapon",
    printedKeywords: [],
  },
  source: {
    recordId: 1336,
    torSlug: "stonehage",
    catalogueName: "stonehage",
    unityArtworkId: 460,
  },
} satisfies IMyloCardEntry;

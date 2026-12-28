import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "007",
  name: {
    en: "Sir Galahad",
    es: "Sir Galahad",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "discard"],
  abilityNotes: [
    "Galahad can attack on entry.",
    "When he damages the opponent's Castle, discard a random card from that opponent's hand.",
  ],
  abilityTextEs:
    "Sir Galahad puede atacar cuando entra en juego. Si hace daño al mazo castillo oponente, descártale 1 al azar.",
  flavorText:
    "Cuando entra en una ciudad, los justos se alegran, las mujeres muestran sus pañuelos y los tiranos…tiemblan.",
  rules: {
    flags: ["AttackOnEntry"],
  },
  behavior: [
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
          random: 1,
        },
      ],
    },
  ],
  original: {
    kind: "ally",
    printedKeywords: [],
  },
  source: {
    recordId: 1283,
    torSlug: "sir-galahad",
    catalogueName: "sir galahad",
    unityArtworkId: 407,
  },
} satisfies IMyloCardEntry;

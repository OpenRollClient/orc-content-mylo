import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "062",
  name: {
    en: "Spring Awakening of Hazelcross",
    es: "Despertar de primavera de Cruceavellano",
    de: "Frühlingserwachen von Haselkreuz",
    fr: "Réveil du printemps de Croix-Noisette",
    zh: "榛木关的春醒",
    jp: "榛の辻の春の目覚め",
  },
  flavor: {
    en: "Two roads cross on a living branch. The frost cracks from below.",
    es: "Dos caminos se cruzan en una rama viva. La escarcha se quiebra desde abajo.",
    de: "Auf einem lebenden Ast kreuzen sich zwei Wege. Von unten bricht die Frostkruste auf.",
    fr: "Deux chemins se croisent sur une branche vivante. Le gel se fissure par en dessous.",
    zh: "两条路在活树枝上交会。霜层从底下裂开。",
    jp: "生きた枝の上で二つの道が交わる。霜が下から割れてゆく。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "royal",
  kind: "talisman",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: [
    "mill",
    "draw",
    "damage-or-reflection",
    "generate-resource",
  ],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

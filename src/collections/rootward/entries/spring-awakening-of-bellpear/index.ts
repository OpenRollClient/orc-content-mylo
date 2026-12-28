import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "014",
  name: {
    en: "Spring Awakening of Bellpear",
    es: "Despertar de primavera de Peraclara",
    de: "Frühlingserwachen von Glockenbirn",
    fr: "Réveil du printemps de Bellepoire",
    zh: "铃梨镇的春醒",
    jp: "鐘梨の里の春の目覚め",
  },
  flavor: {
    en: "The pears chime at every step. The frost cracks from below.",
    es: "Las peras repican a cada paso. La escarcha se quiebra desde abajo.",
    de: "Bei jedem Schritt läuten die Birnen. Von unten bricht die Frostkruste auf.",
    fr: "À chaque pas, les poires tintent. Le gel se fissure par en dessous.",
    zh: "城每走一步，梨子便叮当作响。霜层从底下裂开。",
    jp: "都が歩くたびに梨が鳴る。霜が下から割れてゆく。",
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
          amount: 1,
          restrictedKindFlags: ["Totem"],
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

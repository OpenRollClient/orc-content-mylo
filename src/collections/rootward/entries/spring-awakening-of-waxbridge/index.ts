import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "078",
  name: {
    en: "Spring Awakening of Waxbridge",
    es: "Despertar de primavera de Puentecera",
    de: "Frühlingserwachen von Wachsbrück",
    fr: "Réveil du printemps de Pont-de-Cire",
    zh: "蜡桥的春醒",
    jp: "蜜蝋橋の春の目覚め",
  },
  flavor: {
    en: "The bees mend the bridge each night. The frost cracks from below.",
    es: "Las abejas reparan el puente cada noche. La escarcha se quiebra desde abajo.",
    de: "Nachts flicken die Bienen die Brücke. Von unten bricht die Frostkruste auf.",
    fr: "Chaque nuit, les abeilles réparent le pont. Le gel se fissure par en dessous.",
    zh: "每晚，蜜蜂都会修补桥面。霜层从底下裂开。",
    jp: "夜ごと蜜蜂が橋を繕う。霜が下から割れてゆく。",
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
  cost: 2,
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
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
        {
          kind: "generate-gold",
          amount: 2,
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

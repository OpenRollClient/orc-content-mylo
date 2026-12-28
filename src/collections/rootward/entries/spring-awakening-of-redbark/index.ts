import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "094",
  name: {
    en: "Spring Awakening of Redbark",
    es: "Despertar de primavera de Cortezaroja",
    de: "Frühlingserwachen von Rotrinde",
    fr: "Réveil du printemps de Rouge-Écorce",
    zh: "赤皮村的春醒",
    jp: "赤樹の村の春の目覚め",
  },
  flavor: {
    en: "The infirmary smells of hot resin. The frost cracks from below.",
    es: "La enfermería huele a resina caliente. La escarcha se quiebra desde abajo.",
    de: "Die Krankenstube duftet nach warmem Harz. Von unten bricht die Frostkruste auf.",
    fr: "L’infirmerie sent la résine chaude. Le gel se fissure par en dessous.",
    zh: "医舍里弥漫着热树脂的清香。霜层从底下裂开。",
    jp: "療養所には温めた樹脂の香りが漂う。霜が下から割れてゆく。",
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
          restrictedKindFlags: ["Ally"],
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

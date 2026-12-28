import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "046",
  name: {
    en: "Spring Awakening of Plumhollow",
    es: "Despertar de primavera de Ciruelabaja",
    de: "Frühlingserwachen von Pflaumengrund",
    fr: "Réveil du printemps de Valprune",
    zh: "梅谷的春醒",
    jp: "梅の谷の春の目覚め",
  },
  flavor: {
    en: "A single plum tree shades the market. The frost cracks from below.",
    es: "Un solo ciruelo da sombra al mercado. La escarcha se quiebra desde abajo.",
    de: "Ein einziger Pflaumenbaum beschattet den Markt. Von unten bricht die Frostkruste auf.",
    fr: "Un seul prunier ombrage le marché. Le gel se fissure par en dessous.",
    zh: "一株梅树为整座集市遮阴。霜层从底下裂开。",
    jp: "一本の梅の木が市場をすっぽり覆う。霜が下から割れてゆく。",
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
          restrictedKindFlags: ["Weapon"],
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

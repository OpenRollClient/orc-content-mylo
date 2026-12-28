import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "110",
  name: {
    en: "Spring Awakening of Graftford",
    es: "Despertar de primavera de Vadoinjerto",
    de: "Frühlingserwachen von Pfropffurt",
    fr: "Réveil du printemps de Guégreffe",
    zh: "接枝渡的春醒",
    jp: "接ぎ木の渡しの春の目覚め",
  },
  flavor: {
    en: "Old roots still remember the riverbed. The frost cracks from below.",
    es: "Las raíces viejas aún recuerdan el cauce. La escarcha se quiebra desde abajo.",
    de: "Alte Wurzeln kennen noch das Flussbett. Von unten bricht die Frostkruste auf.",
    fr: "Les vieilles racines se souviennent encore du lit de la rivière. Le gel se fissure par en dessous.",
    zh: "老根还记得河床的模样。霜层从底下裂开。",
    jp: "古い根は今も川床を覚えている。霜が下から割れてゆく。",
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

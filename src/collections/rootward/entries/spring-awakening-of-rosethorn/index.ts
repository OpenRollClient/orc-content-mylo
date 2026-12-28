import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "030",
  name: {
    en: "Spring Awakening of Rosethorn",
    es: "Despertar de primavera de Rosalzarza",
    de: "Frühlingserwachen von Rosendorn",
    fr: "Réveil du printemps de Roncefleur",
    zh: "蔷棘堡的春醒",
    jp: "茨の砦の春の目覚め",
  },
  flavor: {
    en: "The watchtower blooms in winter. The frost cracks from below.",
    es: "La atalaya florece en invierno. La escarcha se quiebra desde abajo.",
    de: "Der Wachturm blüht im Winter. Von unten bricht die Frostkruste auf.",
    fr: "La tour de guet fleurit en hiver. Le gel se fissure par en dessous.",
    zh: "望楼在严冬开花。霜层从底下裂开。",
    jp: "冬になると物見塔に花が咲く。霜が下から割れてゆく。",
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
          kind: "mill-opponent",
          amount: 3,
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

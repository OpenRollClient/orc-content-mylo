import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "131",
  name: {
    en: "Rooftop Ferrywoman of Bluecourt",
    es: "Barquera de los tejados de Patioazul",
    de: "Dachfährfrau von Blauhof",
    fr: "Passeuse des toits de Cour-d’Azur",
    zh: "蓝庭的屋脊渡娘",
    jp: "青の中庭の屋根伝いの渡し守",
  },
  flavor: {
    en: "Fish weave between the rafters. Chimneys serve as mooring posts.",
    es: "Los peces zigzaguean entre las vigas. Las chimeneas sirven de amarras.",
    de: "Fische huschen zwischen den Dachsparren hindurch. Schornsteine dienen als Poller.",
    fr: "Les poissons filent entre les chevrons. Les cheminées servent de bornes d’amarrage.",
    zh: "鱼群穿梭于房梁之间。烟囱成了系船桩。",
    jp: "梁の間を魚が泳ぐ。煙突に舟をつなぐ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "damage-or-reflection", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

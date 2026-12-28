import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "144",
  name: {
    en: "Beacon Stone of Bluecourt",
    es: "Piedra guía de Patioazul",
    de: "Leuchtstein von Blauhof",
    fr: "Pierre-balise de Cour-d’Azur",
    zh: "蓝庭的引航石",
    jp: "青の中庭の導きの石",
  },
  flavor: {
    en: "Fish weave between the rafters. Its glow pulses like a heartbeat.",
    es: "Los peces zigzaguean entre las vigas. Su luz late como un corazón.",
    de: "Fische huschen zwischen den Dachsparren hindurch. Sein Licht pulsiert wie ein Herz.",
    fr: "Les poissons filent entre les chevrons. Sa lumière bat comme un cœur.",
    zh: "鱼群穿梭于房梁之间。微光如心跳般明灭。",
    jp: "梁の間を魚が泳ぐ。その光は鼓動のように脈打つ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "totem",
  cost: 2,
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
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
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

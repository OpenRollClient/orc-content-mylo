import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "137",
  name: {
    en: "Mirror Carp of Bluecourt",
    es: "Carpa de espejo de Patioazul",
    de: "Spiegelkarpfen von Blauhof",
    fr: "Carpe miroir de Cour-d’Azur",
    zh: "蓝庭的镜鲤",
    jp: "青の中庭の鏡鯉",
  },
  flavor: {
    en: "Fish weave between the rafters. Each scale holds a different face.",
    es: "Los peces zigzaguean entre las vigas. Cada escama guarda un rostro distinto.",
    de: "Fische huschen zwischen den Dachsparren hindurch. Jede Schuppe birgt ein anderes Gesicht.",
    fr: "Les poissons filent entre les chevrons. Chaque écaille abrite un visage différent.",
    zh: "鱼群穿梭于房梁之间。每片鳞都藏着不同的面孔。",
    jp: "梁の間を魚が泳ぐ。鱗ごとに違う顔が映る。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: ["Unblockable"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "damage-to-castle",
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
  abilityFamilies: ["draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;

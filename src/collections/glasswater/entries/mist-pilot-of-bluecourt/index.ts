import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "130",
  name: {
    en: "Mist Pilot of Bluecourt",
    es: "Piloto de la bruma de Patioazul",
    de: "Nebellotse von Blauhof",
    fr: "Pilote des brumes de Cour-d’Azur",
    zh: "蓝庭的引雾人",
    jp: "青の中庭の霧の水先人",
  },
  flavor: {
    en: "Fish weave between the rafters. The current sings the safest route.",
    es: "Los peces zigzaguean entre las vigas. La corriente canta la ruta más segura.",
    de: "Fische huschen zwischen den Dachsparren hindurch. Die Strömung singt vom sichersten Weg.",
    fr: "Les poissons filent entre les chevrons. Le courant chante la voie la plus sûre.",
    zh: "鱼群穿梭于房梁之间。水流唱出最安全的航道。",
    jp: "梁の間を魚が泳ぐ。流れが安全な航路を歌う。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 1,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

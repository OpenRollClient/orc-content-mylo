import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "121",
  name: {
    en: "Chain Rider of Thunder Depot",
    es: "Jinete de cadenas de Patio Trueno",
    de: "Kettenreiter von Donnerhof",
    fr: "Cavalier des chaînes de Gare-Tonnerre",
    zh: "雷鸣车场的链骑手",
    jp: "雷鳴車庫の鎖乗り",
  },
  flavor: {
    en: "Rumbling begins long before the first train. The safest seat swings between cars.",
    es: "El estruendo se adelanta al primer tren. El asiento más seguro cuelga entre vagones.",
    de: "Lange vor dem ersten Zug beginnt das Grollen. Der sicherste Sitz schwingt zwischen den Wagen.",
    fr: "Le grondement précède de loin le premier train. Le siège le plus sûr se balance entre les wagons.",
    zh: "头班车未到，轰鸣早已响起。最安全的座位悬在车厢之间。",
    jp: "始発のはるか前から地鳴りがする。一番安全な席は車両の間で揺れる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "challenger",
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
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;

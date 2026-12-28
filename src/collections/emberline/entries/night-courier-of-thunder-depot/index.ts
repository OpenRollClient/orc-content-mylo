import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "114",
  name: {
    en: "Night Courier of Thunder Depot",
    es: "Mensajera nocturna de Patio Trueno",
    de: "Nachtkurierin von Donnerhof",
    fr: "Messagère de nuit de Gare-Tonnerre",
    zh: "雷鸣车场的夜行信使",
    jp: "雷鳴車庫の夜の急使",
  },
  flavor: {
    en: "Rumbling begins long before the first train. The seal must reach dawn intact.",
    es: "El estruendo se adelanta al primer tren. El sello debe llegar intacto al alba.",
    de: "Lange vor dem ersten Zug beginnt das Grollen. Das Siegel muss bis zum Morgen halten.",
    fr: "Le grondement précède de loin le premier train. Le sceau doit rester intact jusqu’à l’aube.",
    zh: "头班车未到，轰鸣早已响起。封蜡得完好地撑到天亮。",
    jp: "始発のはるか前から地鳴りがする。夜明けまで封蝋を守り抜く。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "knight",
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

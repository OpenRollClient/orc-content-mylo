import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "002",
  name: {
    en: "Night Courier of Cinder Junction",
    es: "Mensajera nocturna de Cruce Ceniza",
    de: "Nachtkurierin von Aschenkreuz",
    fr: "Messagère de nuit de Croisée des Cendres",
    zh: "灰烬枢纽的夜行信使",
    jp: "灰の分岐点の夜の急使",
  },
  flavor: {
    en: "Three rails vanish into black snow. The seal must reach dawn intact.",
    es: "Tres rieles se pierden en la nieve negra. El sello debe llegar intacto al alba.",
    de: "Drei Schienen verlieren sich im schwarzen Schnee. Das Siegel muss bis zum Morgen halten.",
    fr: "Trois rails disparaissent sous la neige noire. Le sceau doit rester intact jusqu’à l’aube.",
    zh: "三条铁轨消失在黑雪中。封蜡得完好地撑到天亮。",
    jp: "三本のレールが黒い雪に消える。夜明けまで封蝋を守り抜く。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "dragon",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

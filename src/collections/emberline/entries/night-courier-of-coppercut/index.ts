import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "034",
  name: {
    en: "Night Courier of Coppercut",
    es: "Mensajera nocturna de Tajo Cobre",
    de: "Nachtkurierin von Kupferklamm",
    fr: "Messagère de nuit de Faille de Cuivre",
    zh: "铜峡的夜行信使",
    jp: "銅の峡谷の夜の急使",
  },
  flavor: {
    en: "Whistles echo for miles. The seal must reach dawn intact.",
    es: "Los silbatos resuenan a kilómetros. El sello debe llegar intacto al alba.",
    de: "Die Pfiffe hallen kilometerweit. Das Siegel muss bis zum Morgen halten.",
    fr: "Les sifflets résonnent à des kilomètres. Le sceau doit rester intact jusqu’à l’aube.",
    zh: "汽笛声回荡数里。封蜡得完好地撑到天亮。",
    jp: "汽笛がはるか遠くまで響く。夜明けまで封蝋を守り抜く。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "challenger",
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
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

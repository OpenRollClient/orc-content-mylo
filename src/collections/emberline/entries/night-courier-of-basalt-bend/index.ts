import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "050",
  name: {
    en: "Night Courier of Basalt Bend",
    es: "Mensajera nocturna de Curvabasalto",
    de: "Nachtkurierin von Basaltbogen",
    fr: "Messagère de nuit de Boucle de Basalte",
    zh: "玄武岩弯道的夜行信使",
    jp: "玄武岩のカーブの夜の急使",
  },
  flavor: {
    en: "The gorge swallows the last carriage first. The seal must reach dawn intact.",
    es: "La quebrada se traga primero el último vagón. El sello debe llegar intacto al alba.",
    de: "Die Schlucht verschluckt den letzten Wagen zuerst. Das Siegel muss bis zum Morgen halten.",
    fr: "Le ravin avale le dernier wagon en premier. Le sceau doit rester intact jusqu’à l’aube.",
    zh: "峡谷先吞下末节车厢。封蜡得完好地撑到天亮。",
    jp: "谷は最後尾の車両からのみ込む。夜明けまで封蝋を守り抜く。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "dragon",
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
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

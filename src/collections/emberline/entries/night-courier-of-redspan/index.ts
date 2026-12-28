import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "082",
  name: {
    en: "Night Courier of Redspan",
    es: "Mensajera nocturna de Puente Rojo",
    de: "Nachtkurierin von Rotbrück",
    fr: "Messagère de nuit de Pont-Rouge",
    zh: "赤桥的夜行信使",
    jp: "赤橋の夜の急使",
  },
  flavor: {
    en: "Lava flows beneath the sleepers. The seal must reach dawn intact.",
    es: "La lava fluye bajo los durmientes. El sello debe llegar intacto al alba.",
    de: "Unter den Schwellen fließt Lava. Das Siegel muss bis zum Morgen halten.",
    fr: "La lave coule sous les traverses. Le sceau doit rester intact jusqu’à l’aube.",
    zh: "岩浆在枕木下流淌。封蜡得完好地撑到天亮。",
    jp: "枕木の下を溶岩が流れる。夜明けまで封蝋を守り抜く。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "challenger",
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
          amount: 2,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

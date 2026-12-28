import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "018",
  name: {
    en: "Night Courier of Kilnspire",
    es: "Mensajera nocturna de Torrefuego",
    de: "Nachtkurierin von Ofenturm",
    fr: "Messagère de nuit de Tour-Fournaise",
    zh: "窑塔的夜行信使",
    jp: "窯の塔の夜の急使",
  },
  flavor: {
    en: "The bricks still glow at midnight. The seal must reach dawn intact.",
    es: "Los ladrillos aún brillan a medianoche. El sello debe llegar intacto al alba.",
    de: "Um Mitternacht glühen die Ziegel noch. Das Siegel muss bis zum Morgen halten.",
    fr: "Les briques rougeoient encore à minuit. Le sceau doit rester intact jusqu’à l’aube.",
    zh: "午夜时砖块仍泛着红光。封蜡得完好地撑到天亮。",
    jp: "真夜中も煉瓦は赤く光る。夜明けまで封蝋を守り抜く。",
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "021",
  name: {
    en: "Signal Tender of Kilnspire",
    es: "Guardavía de Torrefuego",
    de: "Signalwärter von Ofenturm",
    fr: "Garde-signaux de Tour-Fournaise",
    zh: "窑塔的信号员",
    jp: "窯の塔の信号係",
  },
  flavor: {
    en: "The bricks still glow at midnight. A red scarf can halt a freight train.",
    es: "Los ladrillos aún brillan a medianoche. Un pañuelo rojo puede detener un tren de carga.",
    de: "Um Mitternacht glühen die Ziegel noch. Ein rotes Tuch kann einen Güterzug stoppen.",
    fr: "Les briques rougeoient encore à minuit. Un foulard rouge peut arrêter un train de marchandises.",
    zh: "午夜时砖块仍泛着红光。一条红巾就能拦下一列货车。",
    jp: "真夜中も煉瓦は赤く光る。赤い布一枚で貨物列車も止まる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "destroyed",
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

import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "117",
  name: {
    en: "Signal Tender of Thunder Depot",
    es: "Guardavía de Patio Trueno",
    de: "Signalwärter von Donnerhof",
    fr: "Garde-signaux de Gare-Tonnerre",
    zh: "雷鸣车场的信号员",
    jp: "雷鳴車庫の信号係",
  },
  flavor: {
    en: "Rumbling begins long before the first train. A red scarf can halt a freight train.",
    es: "El estruendo se adelanta al primer tren. Un pañuelo rojo puede detener un tren de carga.",
    de: "Lange vor dem ersten Zug beginnt das Grollen. Ein rotes Tuch kann einen Güterzug stoppen.",
    fr: "Le grondement précède de loin le premier train. Un foulard rouge peut arrêter un train de marchandises.",
    zh: "头班车未到，轰鸣早已响起。一条红巾就能拦下一列货车。",
    jp: "始発のはるか前から地鳴りがする。赤い布一枚で貨物列車も止まる。",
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
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

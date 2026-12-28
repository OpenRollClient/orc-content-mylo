import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "053",
  name: {
    en: "Signal Tender of Basalt Bend",
    es: "Guardavía de Curvabasalto",
    de: "Signalwärter von Basaltbogen",
    fr: "Garde-signaux de Boucle de Basalte",
    zh: "玄武岩弯道的信号员",
    jp: "玄武岩のカーブの信号係",
  },
  flavor: {
    en: "The gorge swallows the last carriage first. A red scarf can halt a freight train.",
    es: "La quebrada se traga primero el último vagón. Un pañuelo rojo puede detener un tren de carga.",
    de: "Die Schlucht verschluckt den letzten Wagen zuerst. Ein rotes Tuch kann einen Güterzug stoppen.",
    fr: "Le ravin avale le dernier wagon en premier. Un foulard rouge peut arrêter un train de marchandises.",
    zh: "峡谷先吞下末节车厢。一条红巾就能拦下一列货车。",
    jp: "谷は最後尾の車両からのみ込む。赤い布一枚で貨物列車も止まる。",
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

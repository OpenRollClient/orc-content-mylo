import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "037",
  name: {
    en: "Signal Tender of Coppercut",
    es: "Guardavía de Tajo Cobre",
    de: "Signalwärter von Kupferklamm",
    fr: "Garde-signaux de Faille de Cuivre",
    zh: "铜峡的信号员",
    jp: "銅の峡谷の信号係",
  },
  flavor: {
    en: "Whistles echo for miles. A red scarf can halt a freight train.",
    es: "Los silbatos resuenan a kilómetros. Un pañuelo rojo puede detener un tren de carga.",
    de: "Die Pfiffe hallen kilometerweit. Ein rotes Tuch kann einen Güterzug stoppen.",
    fr: "Les sifflets résonnent à des kilomètres. Un foulard rouge peut arrêter un train de marchandises.",
    zh: "汽笛声回荡数里。一条红巾就能拦下一列货车。",
    jp: "汽笛がはるか遠くまで響く。赤い布一枚で貨物列車も止まる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "challenger",
  printedKeywords: [],
  force: 3,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "destroyed",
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

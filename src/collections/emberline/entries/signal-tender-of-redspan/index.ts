import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "085",
  name: {
    en: "Signal Tender of Redspan",
    es: "Guardavía de Puente Rojo",
    de: "Signalwärter von Rotbrück",
    fr: "Garde-signaux de Pont-Rouge",
    zh: "赤桥的信号员",
    jp: "赤橋の信号係",
  },
  flavor: {
    en: "Lava flows beneath the sleepers. A red scarf can halt a freight train.",
    es: "La lava fluye bajo los durmientes. Un pañuelo rojo puede detener un tren de carga.",
    de: "Unter den Schwellen fließt Lava. Ein rotes Tuch kann einen Güterzug stoppen.",
    fr: "La lave coule sous les traverses. Un foulard rouge peut arrêter un train de marchandises.",
    zh: "岩浆在枕木下流淌。一条红巾就能拦下一列货车。",
    jp: "枕木の下を溶岩が流れる。赤い布一枚で貨物列車も止まる。",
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

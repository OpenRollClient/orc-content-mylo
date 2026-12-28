import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "005",
  name: {
    en: "Signal Tender of Cinder Junction",
    es: "Guardavía de Cruce Ceniza",
    de: "Signalwärter von Aschenkreuz",
    fr: "Garde-signaux de Croisée des Cendres",
    zh: "灰烬枢纽的信号员",
    jp: "灰の分岐点の信号係",
  },
  flavor: {
    en: "Three rails vanish into black snow. A red scarf can halt a freight train.",
    es: "Tres rieles se pierden en la nieve negra. Un pañuelo rojo puede detener un tren de carga.",
    de: "Drei Schienen verlieren sich im schwarzen Schnee. Ein rotes Tuch kann einen Güterzug stoppen.",
    fr: "Trois rails disparaissent sous la neige noire. Un foulard rouge peut arrêter un train de marchandises.",
    zh: "三条铁轨消失在黑雪中。一条红巾就能拦下一列货车。",
    jp: "三本のレールが黒い雪に消える。赤い布一枚で貨物列車も止まる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "dragon",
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
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

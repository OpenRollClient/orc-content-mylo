import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "069",
  name: {
    en: "Signal Tender of Firemouth",
    es: "Guardavía de Bocafuego",
    de: "Signalwärter von Feuerschlund",
    fr: "Garde-signaux de Gueule-de-Feu",
    zh: "火喉口的信号员",
    jp: "火吹き口の信号係",
  },
  flavor: {
    en: "The mountain breathes through iron grates. A red scarf can halt a freight train.",
    es: "La montaña respira por rejillas de hierro. Un pañuelo rojo puede detener un tren de carga.",
    de: "Der Berg atmet durch Eisengitter. Ein rotes Tuch kann einen Güterzug stoppen.",
    fr: "La montagne respire à travers des grilles de fer. Un foulard rouge peut arrêter un train de marchandises.",
    zh: "山峦透过铁栅呼吸。一条红巾就能拦下一列货车。",
    jp: "山が鉄格子越しに息をする。赤い布一枚で貨物列車も止まる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "knight",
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

import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "210",
  name: {
    en: "Bellfounder of Threadbridge",
    es: "Fundidora de campanas de Puente de Hilo",
    de: "Glockengießerin von Fadenbrück",
    fr: "Fondeuse campanaire de Pont-de-Fil",
    zh: "一丝桥的铸钟师",
    jp: "糸橋の鐘鋳師",
  },
  flavor: {
    en: "The ropes hum above a mile of mist. She knows a cracked bell by touch.",
    es: "Las cuerdas zumban sobre un abismo de niebla. Reconoce una campana rajada al tacto.",
    de: "Über dem Nebelabgrund summen die Seile. Einen Riss in der Glocke spürt sie mit den Fingern.",
    fr: "Les cordes vibrent au-dessus d’un gouffre de brume. Elle reconnaît une cloche fêlée au toucher.",
    zh: "绳索在万丈雾海上嗡鸣。她一摸就知道钟裂没裂。",
    jp: "深い霧の谷に吊り縄の唸りが響く。彼女は手触りだけで鐘のひびを見抜く。",
  },
  source: {
    collection: "hushvale",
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
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "066",
  name: {
    en: "Bellfounder of Bronzefalls",
    es: "Fundidora de campanas de Salto de Bronce",
    de: "Glockengießerin von Bronzefall",
    fr: "Fondeuse campanaire de Saut de Bronze",
    zh: "鸣铜瀑的铸钟师",
    jp: "鳴金滝の鐘鋳師",
  },
  flavor: {
    en: "The waterfall covers a hundred songs. She knows a cracked bell by touch.",
    es: "La cascada disimula cien canciones. Reconoce una campana rajada al tacto.",
    de: "Der Wasserfall übertönt hundert Lieder. Einen Riss in der Glocke spürt sie mit den Fingern.",
    fr: "La cascade couvre cent chansons. Elle reconnaît une cloche fêlée au toucher.",
    zh: "瀑声掩住百首歌。她一摸就知道钟裂没裂。",
    jp: "滝音が百の歌をかき消す。彼女は手触りだけで鐘のひびを見抜く。",
  },
  source: {
    collection: "hushvale",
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
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

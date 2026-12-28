import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "002",
  name: {
    en: "Bellfounder of Crookspire",
    es: "Fundidora de campanas de Picotorcido",
    de: "Glockengießerin von Krummspitz",
    fr: "Fondeuse campanaire de Pic-Courbe",
    zh: "曲峰塔的铸钟师",
    jp: "曲がり峰の鐘鋳師",
  },
  flavor: {
    en: "The tower leans in to listen. She knows a cracked bell by touch.",
    es: "La torre se inclina para escuchar. Reconoce una campana rajada al tacto.",
    de: "Der Turm neigt sich, um zu lauschen. Einen Riss in der Glocke spürt sie mit den Fingern.",
    fr: "La tour se penche pour écouter. Elle reconnaît une cloche fêlée au toucher.",
    zh: "高塔侧身倾听。她一摸就知道钟裂没裂。",
    jp: "塔は耳を澄ませて身を傾ける。彼女は手触りだけで鐘のひびを見抜く。",
  },
  source: {
    collection: "hushvale",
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
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

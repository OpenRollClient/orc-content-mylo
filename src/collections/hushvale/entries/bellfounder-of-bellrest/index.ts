import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "162",
  name: {
    en: "Bellfounder of Bellrest",
    es: "Fundidora de campanas de Campanadormida",
    de: "Glockengießerin von Glockenruh",
    fr: "Fondeuse campanaire de Cloche-Dormante",
    zh: "眠钟寺的铸钟师",
    jp: "眠り鐘の鐘鋳師",
  },
  flavor: {
    en: "The monks buried the clappers in spring. She knows a cracked bell by touch.",
    es: "Los monjes enterraron los badajos en primavera. Reconoce una campana rajada al tacto.",
    de: "Im Frühling begruben die Mönche die Klöppel. Einen Riss in der Glocke spürt sie mit den Fingern.",
    fr: "Au printemps, les moines ont enterré les battants des cloches. Elle reconnaît une cloche fêlée au toucher.",
    zh: "僧人们在春天埋了钟舌。她一摸就知道钟裂没裂。",
    jp: "春、僧たちは鐘の舌を土に埋めた。彼女は手触りだけで鐘のひびを見抜く。",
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

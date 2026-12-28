import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "018",
  name: {
    en: "Bellfounder of Mirrordeep",
    es: "Fundidora de campanas de Lagunahonda",
    de: "Glockengießerin von Spiegelgrund",
    fr: "Fondeuse campanaire de Lac-Miroir",
    zh: "镜底潭的铸钟师",
    jp: "鏡ヶ淵の鐘鋳師",
  },
  flavor: {
    en: "The lake still reflects the old bell tower. She knows a cracked bell by touch.",
    es: "El lago aún refleja el antiguo campanario. Reconoce una campana rajada al tacto.",
    de: "Im See spiegelt sich noch der alte Glockenturm. Einen Riss in der Glocke spürt sie mit den Fingern.",
    fr: "Le lac reflète encore l’ancien clocher. Elle reconnaît une cloche fêlée au toucher.",
    zh: "湖里还映着旧钟楼。她一摸就知道钟裂没裂。",
    jp: "湖には今も昔の鐘楼が映る。彼女は手触りだけで鐘のひびを見抜く。",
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
  cost: 3,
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
    {
      trigger: "block",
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
  abilityFamilies: ["damage-or-reflection", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

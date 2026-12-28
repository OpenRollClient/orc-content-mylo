import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "194",
  name: {
    en: "Bellfounder of Thorncourt",
    es: "Fundidora de campanas de Patio de Zarzas",
    de: "Glockengießerin von Dornhof",
    fr: "Fondeuse campanaire de Cour-des-Ronces",
    zh: "荆棘庭的铸钟师",
    jp: "茨の庭の鐘鋳師",
  },
  flavor: {
    en: "The judges fine the thrushes every dawn. She knows a cracked bell by touch.",
    es: "Los jueces multan a los zorzales cada amanecer. Reconoce una campana rajada al tacto.",
    de: "Jeden Morgen verhängen die Richter Geldstrafen gegen die Drosseln. Einen Riss in der Glocke spürt sie mit den Fingern.",
    fr: "Chaque matin, les juges mettent les grives à l’amende. Elle reconnaît une cloche fêlée au toucher.",
    zh: "每天清晨，法官都给画眉鸟开罚单。她一摸就知道钟裂没裂。",
    jp: "毎朝、裁判官はツグミに罰金を科す。彼女は手触りだけで鐘のひびを見抜く。",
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

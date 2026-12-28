import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "130",
  name: {
    en: "Bellfounder of Coppermouth",
    es: "Fundidora de campanas de Bocacobre",
    de: "Glockengießerin von Kupferschlund",
    fr: "Fondeuse campanaire de Gueule-de-Cuivre",
    zh: "赤铜窟的铸钟师",
    jp: "赤銅洞の鐘鋳師",
  },
  flavor: {
    en: "Miners tap their news through the rock. She knows a cracked bell by touch.",
    es: "Los mineros se pasan noticias a golpes en la roca. Reconoce una campana rajada al tacto.",
    de: "Die Bergleute klopfen Nachrichten durchs Gestein. Einen Riss in der Glocke spürt sie mit den Fingern.",
    fr: "Les mineurs transmettent les nouvelles en frappant la roche. Elle reconnaît une cloche fêlée au toucher.",
    zh: "矿工敲着岩壁传消息。她一摸就知道钟裂没裂。",
    jp: "鉱夫は岩を叩いて便りを送る。彼女は手触りだけで鐘のひびを見抜く。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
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
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

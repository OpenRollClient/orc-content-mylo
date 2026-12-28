import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "034",
  name: {
    en: "Bellfounder of Velvetstairs",
    es: "Fundidora de campanas de Gradas de Terciopelo",
    de: "Glockengießerin von Samtstiege",
    fr: "Fondeuse campanaire de Marches de Velours",
    zh: "绒阶巷的铸钟师",
    jp: "ビロード坂の鐘鋳師",
  },
  flavor: {
    en: "Even the steps wear slippers here. She knows a cracked bell by touch.",
    es: "Aquí hasta los peldaños llevan pantuflas. Reconoce una campana rajada al tacto.",
    de: "Hier tragen selbst die Stufen Pantoffeln. Einen Riss in der Glocke spürt sie mit den Fingern.",
    fr: "Ici, même les marches portent des chaussons. Elle reconnaît une cloche fêlée au toucher.",
    zh: "这里连台阶都穿着软底鞋。她一摸就知道钟裂没裂。",
    jp: "ここでは石段まで上履きを履く。彼女は手触りだけで鐘のひびを見抜く。",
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

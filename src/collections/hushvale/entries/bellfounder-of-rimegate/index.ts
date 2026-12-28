import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "050",
  name: {
    en: "Bellfounder of Rimegate",
    es: "Fundidora de campanas de Puerta de Escarcha",
    de: "Glockengießerin von Reiftor",
    fr: "Fondeuse campanaire de Porte-Givre",
    zh: "霜关的铸钟师",
    jp: "霜ヶ関の鐘鋳師",
  },
  flavor: {
    en: "Frost seals the pass before sundown. She knows a cracked bell by touch.",
    es: "La escarcha sella el paso antes del ocaso. Reconoce una campana rajada al tacto.",
    de: "Noch vor Sonnenuntergang versiegelt Reif den Pass. Einen Riss in der Glocke spürt sie mit den Fingern.",
    fr: "Le givre scelle le col avant le couchant. Elle reconnaît une cloche fêlée au toucher.",
    zh: "天未黑，霜已封关。她一摸就知道钟裂没裂。",
    jp: "日暮れを待たず、霜が峠を閉ざす。彼女は手触りだけで鐘のひびを見抜く。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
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

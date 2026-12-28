import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "178",
  name: {
    en: "Bellfounder of Whitequarry",
    es: "Fundidora de campanas de Canterablanca",
    de: "Glockengießerin von Weißbruch",
    fr: "Fondeuse campanaire de Taille-Blanche",
    zh: "白石场的铸钟师",
    jp: "白石切場の鐘鋳師",
  },
  flavor: {
    en: "Chisel marks record the first ban on music. She knows a cracked bell by touch.",
    es: "Las marcas del cincel recuerdan la primera prohibición de la música. Reconoce una campana rajada al tacto.",
    de: "Im Stein steht noch das erste Musikverbot. Einen Riss in der Glocke spürt sie mit den Fingern.",
    fr: "Le premier édit contre la musique reste gravé dans la pierre. Elle reconnaît une cloche fêlée au toucher.",
    zh: "第一道禁乐令还刻在石上。她一摸就知道钟裂没裂。",
    jp: "最初の音楽禁止令が今も岩に刻まれている。彼女は手触りだけで鐘のひびを見抜く。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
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
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

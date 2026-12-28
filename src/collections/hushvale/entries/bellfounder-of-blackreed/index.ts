import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "114",
  name: {
    en: "Bellfounder of Blackreed",
    es: "Fundidora de campanas de Junconegro",
    de: "Glockengießerin von Schwarzried",
    fr: "Fondeuse campanaire de Roseau-Noir",
    zh: "墨苇滩的铸钟师",
    jp: "黒葦原の鐘鋳師",
  },
  flavor: {
    en: "The wind still plays the outlawed flutes. She knows a cracked bell by touch.",
    es: "El viento aún toca las flautas prohibidas. Reconoce una campana rajada al tacto.",
    de: "Der Wind spielt noch immer die verbotenen Flöten. Einen Riss in der Glocke spürt sie mit den Fingern.",
    fr: "Le vent joue encore des flûtes interdites. Elle reconnaît une cloche fêlée au toucher.",
    zh: "风还在吹那些被禁的笛子。她一摸就知道钟裂没裂。",
    jp: "風は今も禁じられた笛を吹く。彼女は手触りだけで鐘のひびを見抜く。",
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

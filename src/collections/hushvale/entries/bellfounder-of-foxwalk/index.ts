import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "146",
  name: {
    en: "Bellfounder of Foxwalk",
    es: "Fundidora de campanas de Senda del Zorro",
    de: "Glockengießerin von Fuchssteg",
    fr: "Fondeuse campanaire de Passe-Renard",
    zh: "狐栈道的铸钟师",
    jp: "狐の渡りの鐘鋳師",
  },
  flavor: {
    en: "One loose plank betrays every footstep. She knows a cracked bell by touch.",
    es: "Una tabla suelta delata cada paso. Reconoce una campana rajada al tacto.",
    de: "Eine lose Planke verrät jeden Schritt. Einen Riss in der Glocke spürt sie mit den Fingern.",
    fr: "Une planche mal fixée trahit chaque pas. Elle reconnaît une cloche fêlée au toucher.",
    zh: "一块松动的木板让每一步都无所遁形。她一摸就知道钟裂没裂。",
    jp: "緩んだ板が一歩ごとに鳴る。彼女は手触りだけで鐘のひびを見抜く。",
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

import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "042",
  name: {
    en: "Sulfur Kite of Coppercut",
    es: "Milano de azufre de Tajo Cobre",
    de: "Schwefelmilan von Kupferklamm",
    fr: "Milan de soufre de Faille de Cuivre",
    zh: "铜峡的硫磺鸢",
    jp: "銅の峡谷の硫黄トビ",
  },
  flavor: {
    en: "Whistles echo for miles. Yellow wings circle the smokestacks.",
    es: "Los silbatos resuenan a kilómetros. Alas amarillas rodean las chimeneas.",
    de: "Die Pfiffe hallen kilometerweit. Gelbe Flügel kreisen um die Schornsteine.",
    fr: "Les sifflets résonnent à des kilomètres. Des ailes jaunes tournent autour des cheminées.",
    zh: "汽笛声回荡数里。黄色双翼盘旋在烟囱上方。",
    jp: "汽笛がはるか遠くまで響く。黄色い翼が煙突の周りを舞う。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: [],
  force: 4,
  rarity: "royal",
  kind: "ally",
  cost: 5,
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
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        lineage: "knight",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;

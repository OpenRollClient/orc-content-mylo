import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "122",
  name: {
    en: "Sulfur Kite of Thunder Depot",
    es: "Milano de azufre de Patio Trueno",
    de: "Schwefelmilan von Donnerhof",
    fr: "Milan de soufre de Gare-Tonnerre",
    zh: "雷鸣车场的硫磺鸢",
    jp: "雷鳴車庫の硫黄トビ",
  },
  flavor: {
    en: "Rumbling begins long before the first train. Yellow wings circle the smokestacks.",
    es: "El estruendo se adelanta al primer tren. Alas amarillas rodean las chimeneas.",
    de: "Lange vor dem ersten Zug beginnt das Grollen. Gelbe Flügel kreisen um die Schornsteine.",
    fr: "Le grondement précède de loin le premier train. Des ailes jaunes tournent autour des cheminées.",
    zh: "头班车未到，轰鸣早已响起。黄色双翼盘旋在烟囱上方。",
    jp: "始発のはるか前から地鳴りがする。黄色い翼が煙突の周りを舞う。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "dragon",
  printedKeywords: [],
  force: 3,
  rarity: "royal",
  kind: "ally",
  cost: 4,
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
          amount: 1,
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
        lineage: "dragon",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;

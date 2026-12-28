import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "010",
  name: {
    en: "Sulfur Kite of Cinder Junction",
    es: "Milano de azufre de Cruce Ceniza",
    de: "Schwefelmilan von Aschenkreuz",
    fr: "Milan de soufre de Croisée des Cendres",
    zh: "灰烬枢纽的硫磺鸢",
    jp: "灰の分岐点の硫黄トビ",
  },
  flavor: {
    en: "Three rails vanish into black snow. Yellow wings circle the smokestacks.",
    es: "Tres rieles se pierden en la nieve negra. Alas amarillas rodean las chimeneas.",
    de: "Drei Schienen verlieren sich im schwarzen Schnee. Gelbe Flügel kreisen um die Schornsteine.",
    fr: "Trois rails disparaissent sous la neige noire. Des ailes jaunes tournent autour des cheminées.",
    zh: "三条铁轨消失在黑雪中。黄色双翼盘旋在烟囱上方。",
    jp: "三本のレールが黒い雪に消える。黄色い翼が煙突の周りを舞う。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "challenger",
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
          amount: 2,
        },
      ],
    },
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 3,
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
        lineage: "challenger",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;

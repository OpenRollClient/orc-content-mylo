import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "090",
  name: {
    en: "Sulfur Kite of Redspan",
    es: "Milano de azufre de Puente Rojo",
    de: "Schwefelmilan von Rotbrück",
    fr: "Milan de soufre de Pont-Rouge",
    zh: "赤桥的硫磺鸢",
    jp: "赤橋の硫黄トビ",
  },
  flavor: {
    en: "Lava flows beneath the sleepers. Yellow wings circle the smokestacks.",
    es: "La lava fluye bajo los durmientes. Alas amarillas rodean las chimeneas.",
    de: "Unter den Schwellen fließt Lava. Gelbe Flügel kreisen um die Schornsteine.",
    fr: "La lave coule sous les traverses. Des ailes jaunes tournent autour des cheminées.",
    zh: "岩浆在枕木下流淌。黄色双翼盘旋在烟囱上方。",
    jp: "枕木の下を溶岩が流れる。黄色い翼が煙突の周りを舞う。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "knight",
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

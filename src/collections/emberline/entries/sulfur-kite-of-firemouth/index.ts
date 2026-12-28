import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "074",
  name: {
    en: "Sulfur Kite of Firemouth",
    es: "Milano de azufre de Bocafuego",
    de: "Schwefelmilan von Feuerschlund",
    fr: "Milan de soufre de Gueule-de-Feu",
    zh: "火喉口的硫磺鸢",
    jp: "火吹き口の硫黄トビ",
  },
  flavor: {
    en: "The mountain breathes through iron grates. Yellow wings circle the smokestacks.",
    es: "La montaña respira por rejillas de hierro. Alas amarillas rodean las chimeneas.",
    de: "Der Berg atmet durch Eisengitter. Gelbe Flügel kreisen um die Schornsteine.",
    fr: "La montagne respire à travers des grilles de fer. Des ailes jaunes tournent autour des cheminées.",
    zh: "山峦透过铁栅呼吸。黄色双翼盘旋在烟囱上方。",
    jp: "山が鉄格子越しに息をする。黄色い翼が煙突の周りを舞う。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "dragon",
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

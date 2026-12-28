import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "026",
  name: {
    en: "Sulfur Kite of Kilnspire",
    es: "Milano de azufre de Torrefuego",
    de: "Schwefelmilan von Ofenturm",
    fr: "Milan de soufre de Tour-Fournaise",
    zh: "窑塔的硫磺鸢",
    jp: "窯の塔の硫黄トビ",
  },
  flavor: {
    en: "The bricks still glow at midnight. Yellow wings circle the smokestacks.",
    es: "Los ladrillos aún brillan a medianoche. Alas amarillas rodean las chimeneas.",
    de: "Um Mitternacht glühen die Ziegel noch. Gelbe Flügel kreisen um die Schornsteine.",
    fr: "Les briques rougeoient encore à minuit. Des ailes jaunes tournent autour des cheminées.",
    zh: "午夜时砖块仍泛着红光。黄色双翼盘旋在烟囱上方。",
    jp: "真夜中も煉瓦は赤く光る。黄色い翼が煙突の周りを舞う。",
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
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
  abilityFamilies: ["generate-resource", "modify-force"],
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

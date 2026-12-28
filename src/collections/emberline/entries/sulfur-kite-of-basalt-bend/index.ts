import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "058",
  name: {
    en: "Sulfur Kite of Basalt Bend",
    es: "Milano de azufre de Curvabasalto",
    de: "Schwefelmilan von Basaltbogen",
    fr: "Milan de soufre de Boucle de Basalte",
    zh: "玄武岩弯道的硫磺鸢",
    jp: "玄武岩のカーブの硫黄トビ",
  },
  flavor: {
    en: "The gorge swallows the last carriage first. Yellow wings circle the smokestacks.",
    es: "La quebrada se traga primero el último vagón. Alas amarillas rodean las chimeneas.",
    de: "Die Schlucht verschluckt den letzten Wagen zuerst. Gelbe Flügel kreisen um die Schornsteine.",
    fr: "Le ravin avale le dernier wagon en premier. Des ailes jaunes tournent autour des cheminées.",
    zh: "峡谷先吞下末节车厢。黄色双翼盘旋在烟囱上方。",
    jp: "谷は最後尾の車両からのみ込む。黄色い翼が煙突の周りを舞う。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "challenger",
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
          kind: "draw",
          amount: 1,
          fromZones: "castle",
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
  abilityFamilies: ["draw", "modify-force"],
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

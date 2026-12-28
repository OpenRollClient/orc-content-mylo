import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "026",
  name: {
    en: "Master Locksmith of Mirrordeep",
    es: "Maestro cerrajero de Lagunahonda",
    de: "Schlossermeister von Spiegelgrund",
    fr: "Maître serrurier de Lac-Miroir",
    zh: "镜底潭的锁匠师傅",
    jp: "鏡ヶ淵の鍵師の親方",
  },
  flavor: {
    en: "The lake still reflects the old bell tower. He files each key to a different pitch.",
    es: "El lago aún refleja el antiguo campanario. Lima cada llave hasta darle una nota distinta.",
    de: "Im See spiegelt sich noch der alte Glockenturm. Er feilt jeden Schlüssel auf einen eigenen Ton.",
    fr: "Le lac reflète encore l’ancien clocher. Il lime chaque clé pour lui donner une note différente.",
    zh: "湖里还映着旧钟楼。他把每把钥匙锉出不同的音高。",
    jp: "湖には今も昔の鐘楼が映る。鍵の音が一本ずつ違うようにやすりをかける。",
  },
  source: {
    collection: "hushvale",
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
        lineage: "knight",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;

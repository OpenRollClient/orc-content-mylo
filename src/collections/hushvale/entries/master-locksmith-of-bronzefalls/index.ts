import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "074",
  name: {
    en: "Master Locksmith of Bronzefalls",
    es: "Maestro cerrajero de Salto de Bronce",
    de: "Schlossermeister von Bronzefall",
    fr: "Maître serrurier de Saut de Bronze",
    zh: "鸣铜瀑的锁匠师傅",
    jp: "鳴金滝の鍵師の親方",
  },
  flavor: {
    en: "The waterfall covers a hundred songs. He files each key to a different pitch.",
    es: "La cascada disimula cien canciones. Lima cada llave hasta darle una nota distinta.",
    de: "Der Wasserfall übertönt hundert Lieder. Er feilt jeden Schlüssel auf einen eigenen Ton.",
    fr: "La cascade couvre cent chansons. Il lime chaque clé pour lui donner une note différente.",
    zh: "瀑声掩住百首歌。他把每把钥匙锉出不同的音高。",
    jp: "滝音が百の歌をかき消す。鍵の音が一本ずつ違うようにやすりをかける。",
  },
  source: {
    collection: "hushvale",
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

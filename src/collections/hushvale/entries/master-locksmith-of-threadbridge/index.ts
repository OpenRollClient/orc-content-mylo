import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "218",
  name: {
    en: "Master Locksmith of Threadbridge",
    es: "Maestro cerrajero de Puente de Hilo",
    de: "Schlossermeister von Fadenbrück",
    fr: "Maître serrurier de Pont-de-Fil",
    zh: "一丝桥的锁匠师傅",
    jp: "糸橋の鍵師の親方",
  },
  flavor: {
    en: "The ropes hum above a mile of mist. He files each key to a different pitch.",
    es: "Las cuerdas zumban sobre un abismo de niebla. Lima cada llave hasta darle una nota distinta.",
    de: "Über dem Nebelabgrund summen die Seile. Er feilt jeden Schlüssel auf einen eigenen Ton.",
    fr: "Les cordes vibrent au-dessus d’un gouffre de brume. Il lime chaque clé pour lui donner une note différente.",
    zh: "绳索在万丈雾海上嗡鸣。他把每把钥匙锉出不同的音高。",
    jp: "深い霧の谷に吊り縄の唸りが響く。鍵の音が一本ずつ違うようにやすりをかける。",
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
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
        lineage: "knight",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;

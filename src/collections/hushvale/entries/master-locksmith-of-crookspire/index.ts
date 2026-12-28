import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "010",
  name: {
    en: "Master Locksmith of Crookspire",
    es: "Maestro cerrajero de Picotorcido",
    de: "Schlossermeister von Krummspitz",
    fr: "Maître serrurier de Pic-Courbe",
    zh: "曲峰塔的锁匠师傅",
    jp: "曲がり峰の鍵師の親方",
  },
  flavor: {
    en: "The tower leans in to listen. He files each key to a different pitch.",
    es: "La torre se inclina para escuchar. Lima cada llave hasta darle una nota distinta.",
    de: "Der Turm neigt sich, um zu lauschen. Er feilt jeden Schlüssel auf einen eigenen Ton.",
    fr: "La tour se penche pour écouter. Il lime chaque clé pour lui donner une note différente.",
    zh: "高塔侧身倾听。他把每把钥匙锉出不同的音高。",
    jp: "塔は耳を澄ませて身を傾ける。鍵の音が一本ずつ違うようにやすりをかける。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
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
          restrictedKindFlags: ["Ally"],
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
  abilityFamilies: ["generate-resource", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        lineage: "shadow",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;

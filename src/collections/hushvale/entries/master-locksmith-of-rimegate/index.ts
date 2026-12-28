import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "058",
  name: {
    en: "Master Locksmith of Rimegate",
    es: "Maestro cerrajero de Puerta de Escarcha",
    de: "Schlossermeister von Reiftor",
    fr: "Maître serrurier de Porte-Givre",
    zh: "霜关的锁匠师傅",
    jp: "霜ヶ関の鍵師の親方",
  },
  flavor: {
    en: "Frost seals the pass before sundown. He files each key to a different pitch.",
    es: "La escarcha sella el paso antes del ocaso. Lima cada llave hasta darle una nota distinta.",
    de: "Noch vor Sonnenuntergang versiegelt Reif den Pass. Er feilt jeden Schlüssel auf einen eigenen Ton.",
    fr: "Le givre scelle le col avant le couchant. Il lime chaque clé pour lui donner une note différente.",
    zh: "天未黑，霜已封关。他把每把钥匙锉出不同的音高。",
    jp: "日暮れを待たず、霜が峠を閉ざす。鍵の音が一本ずつ違うようにやすりをかける。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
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

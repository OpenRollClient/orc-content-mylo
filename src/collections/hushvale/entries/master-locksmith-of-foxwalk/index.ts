import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "154",
  name: {
    en: "Master Locksmith of Foxwalk",
    es: "Maestro cerrajero de Senda del Zorro",
    de: "Schlossermeister von Fuchssteg",
    fr: "Maître serrurier de Passe-Renard",
    zh: "狐栈道的锁匠师傅",
    jp: "狐の渡りの鍵師の親方",
  },
  flavor: {
    en: "One loose plank betrays every footstep. He files each key to a different pitch.",
    es: "Una tabla suelta delata cada paso. Lima cada llave hasta darle una nota distinta.",
    de: "Eine lose Planke verrät jeden Schritt. Er feilt jeden Schlüssel auf einen eigenen Ton.",
    fr: "Une planche mal fixée trahit chaque pas. Il lime chaque clé pour lui donner une note différente.",
    zh: "一块松动的木板让每一步都无所遁形。他把每把钥匙锉出不同的音高。",
    jp: "緩んだ板が一歩ごとに鳴る。鍵の音が一本ずつ違うようにやすりをかける。",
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
        lineage: "shadow",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;

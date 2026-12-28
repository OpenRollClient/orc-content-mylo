import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "202",
  name: {
    en: "Master Locksmith of Thorncourt",
    es: "Maestro cerrajero de Patio de Zarzas",
    de: "Schlossermeister von Dornhof",
    fr: "Maître serrurier de Cour-des-Ronces",
    zh: "荆棘庭的锁匠师傅",
    jp: "茨の庭の鍵師の親方",
  },
  flavor: {
    en: "The judges fine the thrushes every dawn. He files each key to a different pitch.",
    es: "Los jueces multan a los zorzales cada amanecer. Lima cada llave hasta darle una nota distinta.",
    de: "Jeden Morgen verhängen die Richter Geldstrafen gegen die Drosseln. Er feilt jeden Schlüssel auf einen eigenen Ton.",
    fr: "Chaque matin, les juges mettent les grives à l’amende. Il lime chaque clé pour lui donner une note différente.",
    zh: "每天清晨，法官都给画眉鸟开罚单。他把每把钥匙锉出不同的音高。",
    jp: "毎朝、裁判官はツグミに罰金を科す。鍵の音が一本ずつ違うようにやすりをかける。",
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
        lineage: "shadow",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;

import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "138",
  name: {
    en: "Master Locksmith of Coppermouth",
    es: "Maestro cerrajero de Bocacobre",
    de: "Schlossermeister von Kupferschlund",
    fr: "Maître serrurier de Gueule-de-Cuivre",
    zh: "赤铜窟的锁匠师傅",
    jp: "赤銅洞の鍵師の親方",
  },
  flavor: {
    en: "Miners tap their news through the rock. He files each key to a different pitch.",
    es: "Los mineros se pasan noticias a golpes en la roca. Lima cada llave hasta darle una nota distinta.",
    de: "Die Bergleute klopfen Nachrichten durchs Gestein. Er feilt jeden Schlüssel auf einen eigenen Ton.",
    fr: "Les mineurs transmettent les nouvelles en frappant la roche. Il lime chaque clé pour lui donner une note différente.",
    zh: "矿工敲着岩壁传消息。他把每把钥匙锉出不同的音高。",
    jp: "鉱夫は岩を叩いて便りを送る。鍵の音が一本ずつ違うようにやすりをかける。",
  },
  source: {
    collection: "hushvale",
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
          amount: 2,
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
        lineage: "challenger",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;

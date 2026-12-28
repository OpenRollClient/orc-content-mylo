import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "186",
  name: {
    en: "Master Locksmith of Whitequarry",
    es: "Maestro cerrajero de Canterablanca",
    de: "Schlossermeister von Weißbruch",
    fr: "Maître serrurier de Taille-Blanche",
    zh: "白石场的锁匠师傅",
    jp: "白石切場の鍵師の親方",
  },
  flavor: {
    en: "Chisel marks record the first ban on music. He files each key to a different pitch.",
    es: "Las marcas del cincel recuerdan la primera prohibición de la música. Lima cada llave hasta darle una nota distinta.",
    de: "Im Stein steht noch das erste Musikverbot. Er feilt jeden Schlüssel auf einen eigenen Ton.",
    fr: "Le premier édit contre la musique reste gravé dans la pierre. Il lime chaque clé pour lui donner une note différente.",
    zh: "第一道禁乐令还刻在石上。他把每把钥匙锉出不同的音高。",
    jp: "最初の音楽禁止令が今も岩に刻まれている。鍵の音が一本ずつ違うようにやすりをかける。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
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
          amount: 2,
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
        lineage: "challenger",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;

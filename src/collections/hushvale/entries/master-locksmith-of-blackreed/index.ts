import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "122",
  name: {
    en: "Master Locksmith of Blackreed",
    es: "Maestro cerrajero de Junconegro",
    de: "Schlossermeister von Schwarzried",
    fr: "Maître serrurier de Roseau-Noir",
    zh: "墨苇滩的锁匠师傅",
    jp: "黒葦原の鍵師の親方",
  },
  flavor: {
    en: "The wind still plays the outlawed flutes. He files each key to a different pitch.",
    es: "El viento aún toca las flautas prohibidas. Lima cada llave hasta darle una nota distinta.",
    de: "Der Wind spielt noch immer die verbotenen Flöten. Er feilt jeden Schlüssel auf einen eigenen Ton.",
    fr: "Le vent joue encore des flûtes interdites. Il lime chaque clé pour lui donner une note différente.",
    zh: "风还在吹那些被禁的笛子。他把每把钥匙锉出不同的音高。",
    jp: "風は今も禁じられた笛を吹く。鍵の音が一本ずつ違うようにやすりをかける。",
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
          amount: 1,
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
        lineage: "knight",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;

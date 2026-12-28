import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "170",
  name: {
    en: "Master Locksmith of Bellrest",
    es: "Maestro cerrajero de Campanadormida",
    de: "Schlossermeister von Glockenruh",
    fr: "Maître serrurier de Cloche-Dormante",
    zh: "眠钟寺的锁匠师傅",
    jp: "眠り鐘の鍵師の親方",
  },
  flavor: {
    en: "The monks buried the clappers in spring. He files each key to a different pitch.",
    es: "Los monjes enterraron los badajos en primavera. Lima cada llave hasta darle una nota distinta.",
    de: "Im Frühling begruben die Mönche die Klöppel. Er feilt jeden Schlüssel auf einen eigenen Ton.",
    fr: "Au printemps, les moines ont enterré les battants des cloches. Il lime chaque clé pour lui donner une note différente.",
    zh: "僧人们在春天埋了钟舌。他把每把钥匙锉出不同的音高。",
    jp: "春、僧たちは鐘の舌を土に埋めた。鍵の音が一本ずつ違うようにやすりをかける。",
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

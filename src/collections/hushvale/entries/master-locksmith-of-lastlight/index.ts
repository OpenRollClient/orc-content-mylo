import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "090",
  name: {
    en: "Master Locksmith of Lastlight",
    es: "Maestro cerrajero de Luz Postrera",
    de: "Schlossermeister von Spätlicht",
    fr: "Maître serrurier de Clairsoir",
    zh: "余照台的锁匠师傅",
    jp: "残照台の鍵師の親方",
  },
  flavor: {
    en: "The last sun lingers on a single roof. He files each key to a different pitch.",
    es: "El último rayo se demora en un solo tejado. Lima cada llave hasta darle una nota distinta.",
    de: "Ein letzter Sonnenstrahl verweilt auf einem einzigen Dach. Er feilt jeden Schlüssel auf einen eigenen Ton.",
    fr: "Le dernier rayon s’attarde sur un seul toit. Il lime chaque clé pour lui donner une note différente.",
    zh: "夕阳只留恋一处屋顶。他把每把钥匙锉出不同的音高。",
    jp: "夕日は一軒の屋根にだけ残る。鍵の音が一本ずつ違うようにやすりをかける。",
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

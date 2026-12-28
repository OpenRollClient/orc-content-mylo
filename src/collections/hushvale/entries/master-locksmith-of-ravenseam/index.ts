import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "106",
  name: {
    en: "Master Locksmith of Ravenseam",
    es: "Maestro cerrajero de Costura del Cuervo",
    de: "Schlossermeister von Rabensaum",
    fr: "Maître serrurier de Fil-de-Corbeau",
    zh: "鸦羽坊的锁匠师傅",
    jp: "烏縫町の鍵師の親方",
  },
  flavor: {
    en: "The tailors sew tunes into coat linings. He files each key to a different pitch.",
    es: "Los sastres cosen melodías en los forros de los abrigos. Lima cada llave hasta darle una nota distinta.",
    de: "Die Schneider nähen Melodien ins Mantelfutter. Er feilt jeden Schlüssel auf einen eigenen Ton.",
    fr: "Les tailleurs cousent des airs dans les doublures des manteaux. Il lime chaque clé pour lui donner une note différente.",
    zh: "裁缝把曲调缝进大衣的里子。他把每把钥匙锉出不同的音高。",
    jp: "仕立屋は外套の裏地に旋律を縫い込む。鍵の音が一本ずつ違うようにやすりをかける。",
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

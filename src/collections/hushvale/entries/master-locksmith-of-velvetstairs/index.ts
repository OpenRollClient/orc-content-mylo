import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "042",
  name: {
    en: "Master Locksmith of Velvetstairs",
    es: "Maestro cerrajero de Gradas de Terciopelo",
    de: "Schlossermeister von Samtstiege",
    fr: "Maître serrurier de Marches de Velours",
    zh: "绒阶巷的锁匠师傅",
    jp: "ビロード坂の鍵師の親方",
  },
  flavor: {
    en: "Even the steps wear slippers here. He files each key to a different pitch.",
    es: "Aquí hasta los peldaños llevan pantuflas. Lima cada llave hasta darle una nota distinta.",
    de: "Hier tragen selbst die Stufen Pantoffeln. Er feilt jeden Schlüssel auf einen eigenen Ton.",
    fr: "Ici, même les marches portent des chaussons. Il lime chaque clé pour lui donner une note différente.",
    zh: "这里连台阶都穿着软底鞋。他把每把钥匙锉出不同的音高。",
    jp: "ここでは石段まで上履きを履く。鍵の音が一本ずつ違うようにやすりをかける。",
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
          amount: 2,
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
        lineage: "challenger",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;

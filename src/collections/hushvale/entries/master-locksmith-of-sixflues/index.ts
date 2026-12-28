import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "234",
  name: {
    en: "Master Locksmith of Sixflues",
    es: "Maestro cerrajero de Seis Chimeneas",
    de: "Schlossermeister von Sechsschlot",
    fr: "Maître serrurier de Six-Cheminées",
    zh: "六烟坊的锁匠师傅",
    jp: "六つ煙の鍵師の親方",
  },
  flavor: {
    en: "Six columns of smoke announce the curfew. He files each key to a different pitch.",
    es: "Seis columnas de humo anuncian el toque de queda. Lima cada llave hasta darle una nota distinta.",
    de: "Sechs Rauchsäulen verkünden die Ausgangssperre. Er feilt jeden Schlüssel auf einen eigenen Ton.",
    fr: "Six colonnes de fumée annoncent le couvre-feu. Il lime chaque clé pour lui donner une note différente.",
    zh: "六道炊烟宣告宵禁。他把每把钥匙锉出不同的音高。",
    jp: "六筋の煙が夜間外出禁止を告げる。鍵の音が一本ずつ違うようにやすりをかける。",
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

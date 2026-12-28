import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "233",
  name: {
    en: "Cloud Lynx of Sixflues",
    es: "Lince nuboso de Seis Chimeneas",
    de: "Wolkenluchs von Sechsschlot",
    fr: "Lynx nébuleux de Six-Cheminées",
    zh: "六烟坊的云猞猁",
    jp: "六つ煙の雲山猫",
  },
  flavor: {
    en: "Six columns of smoke announce the curfew. Its whiskers catch the first snow.",
    es: "Seis columnas de humo anuncian el toque de queda. Sus bigotes atrapan la primera nieve.",
    de: "Sechs Rauchsäulen verkünden die Ausgangssperre. Der erste Schnee bleibt an seinen Schnurrhaaren hängen.",
    fr: "Six colonnes de fumée annoncent le couvre-feu. Ses moustaches retiennent les premiers flocons.",
    zh: "六道炊烟宣告宵禁。初雪挂在它的胡须上。",
    jp: "六筋の煙が夜間外出禁止を告げる。初雪はそのひげに降り積もる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: ["Unblockable"],
  force: 2,
  rarity: "courtier",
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
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["attack-or-block", "draw", "damage-or-reflection"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;

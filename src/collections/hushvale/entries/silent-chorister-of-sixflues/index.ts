import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "231",
  name: {
    en: "Silent Chorister of Sixflues",
    es: "Corista silente de Seis Chimeneas",
    de: "Stumme Chorsängerin von Sechsschlot",
    fr: "Choriste muette de Six-Cheminées",
    zh: "六烟坊的无声歌者",
    jp: "六つ煙の無言の聖歌隊員",
  },
  flavor: {
    en: "Six columns of smoke announce the curfew. She sings with ten ink-stained fingers.",
    es: "Seis columnas de humo anuncian el toque de queda. Canta con diez dedos manchados de tinta.",
    de: "Sechs Rauchsäulen verkünden die Ausgangssperre. Sie singt mit zehn tintenfleckigen Fingern.",
    fr: "Six colonnes de fumée annoncent le couvre-feu. Elle chante avec dix doigts tachés d’encre.",
    zh: "六道炊烟宣告宵禁。她用沾满墨迹的十指歌唱。",
    jp: "六筋の煙が夜間外出禁止を告げる。彼女はインクに染まった十本の指で歌う。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
  printedKeywords: ["Fury"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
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
  abilityFamilies: [
    "modify-force",
    "attack-or-block",
    "mill",
    "generate-resource",
  ],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;

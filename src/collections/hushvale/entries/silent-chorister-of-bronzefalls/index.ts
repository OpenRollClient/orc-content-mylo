import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "071",
  name: {
    en: "Silent Chorister of Bronzefalls",
    es: "Corista silente de Salto de Bronce",
    de: "Stumme Chorsängerin von Bronzefall",
    fr: "Choriste muette de Saut de Bronze",
    zh: "鸣铜瀑的无声歌者",
    jp: "鳴金滝の無言の聖歌隊員",
  },
  flavor: {
    en: "The waterfall covers a hundred songs. She sings with ten ink-stained fingers.",
    es: "La cascada disimula cien canciones. Canta con diez dedos manchados de tinta.",
    de: "Der Wasserfall übertönt hundert Lieder. Sie singt mit zehn tintenfleckigen Fingern.",
    fr: "La cascade couvre cent chansons. Elle chante avec dix doigts tachés d’encre.",
    zh: "瀑声掩住百首歌。她用沾满墨迹的十指歌唱。",
    jp: "滝音が百の歌をかき消す。彼女はインクに染まった十本の指で歌う。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: ["Fury"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
  behavior: [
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
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;

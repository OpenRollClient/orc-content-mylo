import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "007",
  name: {
    en: "Silent Chorister of Crookspire",
    es: "Corista silente de Picotorcido",
    de: "Stumme Chorsängerin von Krummspitz",
    fr: "Choriste muette de Pic-Courbe",
    zh: "曲峰塔的无声歌者",
    jp: "曲がり峰の無言の聖歌隊員",
  },
  flavor: {
    en: "The tower leans in to listen. She sings with ten ink-stained fingers.",
    es: "La torre se inclina para escuchar. Canta con diez dedos manchados de tinta.",
    de: "Der Turm neigt sich, um zu lauschen. Sie singt mit zehn tintenfleckigen Fingern.",
    fr: "La tour se penche pour écouter. Elle chante avec dix doigts tachés d’encre.",
    zh: "高塔侧身倾听。她用沾满墨迹的十指歌唱。",
    jp: "塔は耳を澄ませて身を傾ける。彼女はインクに染まった十本の指で歌う。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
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
          amount: 3,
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

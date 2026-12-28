import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "167",
  name: {
    en: "Silent Chorister of Bellrest",
    es: "Corista silente de Campanadormida",
    de: "Stumme Chorsängerin von Glockenruh",
    fr: "Choriste muette de Cloche-Dormante",
    zh: "眠钟寺的无声歌者",
    jp: "眠り鐘の無言の聖歌隊員",
  },
  flavor: {
    en: "The monks buried the clappers in spring. She sings with ten ink-stained fingers.",
    es: "Los monjes enterraron los badajos en primavera. Canta con diez dedos manchados de tinta.",
    de: "Im Frühling begruben die Mönche die Klöppel. Sie singt mit zehn tintenfleckigen Fingern.",
    fr: "Au printemps, les moines ont enterré les battants des cloches. Elle chante avec dix doigts tachés d’encre.",
    zh: "僧人们在春天埋了钟舌。她用沾满墨迹的十指歌唱。",
    jp: "春、僧たちは鐘の舌を土に埋めた。彼女はインクに染まった十本の指で歌う。",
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
  cost: 4,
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
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "attack-or-block", "draw"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;

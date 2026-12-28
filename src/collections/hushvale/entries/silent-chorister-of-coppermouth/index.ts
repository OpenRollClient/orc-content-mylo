import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "135",
  name: {
    en: "Silent Chorister of Coppermouth",
    es: "Corista silente de Bocacobre",
    de: "Stumme Chorsängerin von Kupferschlund",
    fr: "Choriste muette de Gueule-de-Cuivre",
    zh: "赤铜窟的无声歌者",
    jp: "赤銅洞の無言の聖歌隊員",
  },
  flavor: {
    en: "Miners tap their news through the rock. She sings with ten ink-stained fingers.",
    es: "Los mineros se pasan noticias a golpes en la roca. Canta con diez dedos manchados de tinta.",
    de: "Die Bergleute klopfen Nachrichten durchs Gestein. Sie singt mit zehn tintenfleckigen Fingern.",
    fr: "Les mineurs transmettent les nouvelles en frappant la roche. Elle chante avec dix doigts tachés d’encre.",
    zh: "矿工敲着岩壁传消息。她用沾满墨迹的十指歌唱。",
    jp: "鉱夫は岩を叩いて便りを送る。彼女はインクに染まった十本の指で歌う。",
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
  cost: 4,
  behavior: [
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

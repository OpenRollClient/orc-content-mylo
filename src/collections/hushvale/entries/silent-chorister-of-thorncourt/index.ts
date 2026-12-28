import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "199",
  name: {
    en: "Silent Chorister of Thorncourt",
    es: "Corista silente de Patio de Zarzas",
    de: "Stumme Chorsängerin von Dornhof",
    fr: "Choriste muette de Cour-des-Ronces",
    zh: "荆棘庭的无声歌者",
    jp: "茨の庭の無言の聖歌隊員",
  },
  flavor: {
    en: "The judges fine the thrushes every dawn. She sings with ten ink-stained fingers.",
    es: "Los jueces multan a los zorzales cada amanecer. Canta con diez dedos manchados de tinta.",
    de: "Jeden Morgen verhängen die Richter Geldstrafen gegen die Drosseln. Sie singt mit zehn tintenfleckigen Fingern.",
    fr: "Chaque matin, les juges mettent les grives à l’amende. Elle chante avec dix doigts tachés d’encre.",
    zh: "每天清晨，法官都给画眉鸟开罚单。她用沾满墨迹的十指歌唱。",
    jp: "毎朝、裁判官はツグミに罰金を科す。彼女はインクに染まった十本の指で歌う。",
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
          amount: 3,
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

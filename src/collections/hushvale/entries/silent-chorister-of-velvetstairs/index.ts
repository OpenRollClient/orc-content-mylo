import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "039",
  name: {
    en: "Silent Chorister of Velvetstairs",
    es: "Corista silente de Gradas de Terciopelo",
    de: "Stumme Chorsängerin von Samtstiege",
    fr: "Choriste muette de Marches de Velours",
    zh: "绒阶巷的无声歌者",
    jp: "ビロード坂の無言の聖歌隊員",
  },
  flavor: {
    en: "Even the steps wear slippers here. She sings with ten ink-stained fingers.",
    es: "Aquí hasta los peldaños llevan pantuflas. Canta con diez dedos manchados de tinta.",
    de: "Hier tragen selbst die Stufen Pantoffeln. Sie singt mit zehn tintenfleckigen Fingern.",
    fr: "Ici, même les marches portent des chaussons. Elle chante avec dix doigts tachés d’encre.",
    zh: "这里连台阶都穿着软底鞋。她用沾满墨迹的十指歌唱。",
    jp: "ここでは石段まで上履きを履く。彼女はインクに染まった十本の指で歌う。",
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
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;

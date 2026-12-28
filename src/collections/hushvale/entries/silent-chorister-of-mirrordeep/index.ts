import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "023",
  name: {
    en: "Silent Chorister of Mirrordeep",
    es: "Corista silente de Lagunahonda",
    de: "Stumme Chorsängerin von Spiegelgrund",
    fr: "Choriste muette de Lac-Miroir",
    zh: "镜底潭的无声歌者",
    jp: "鏡ヶ淵の無言の聖歌隊員",
  },
  flavor: {
    en: "The lake still reflects the old bell tower. She sings with ten ink-stained fingers.",
    es: "El lago aún refleja el antiguo campanario. Canta con diez dedos manchados de tinta.",
    de: "Im See spiegelt sich noch der alte Glockenturm. Sie singt mit zehn tintenfleckigen Fingern.",
    fr: "Le lac reflète encore l’ancien clocher. Elle chante avec dix doigts tachés d’encre.",
    zh: "湖里还映着旧钟楼。她用沾满墨迹的十指歌唱。",
    jp: "湖には今も昔の鐘楼が映る。彼女はインクに染まった十本の指で歌う。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: [],
  force: 3,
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
    combatFlags: ["CannotAttackAlone"],
  },
} satisfies IMythosOriginalEntry;

import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "055",
  name: {
    en: "Silent Chorister of Rimegate",
    es: "Corista silente de Puerta de Escarcha",
    de: "Stumme Chorsängerin von Reiftor",
    fr: "Choriste muette de Porte-Givre",
    zh: "霜关的无声歌者",
    jp: "霜ヶ関の無言の聖歌隊員",
  },
  flavor: {
    en: "Frost seals the pass before sundown. She sings with ten ink-stained fingers.",
    es: "La escarcha sella el paso antes del ocaso. Canta con diez dedos manchados de tinta.",
    de: "Noch vor Sonnenuntergang versiegelt Reif den Pass. Sie singt mit zehn tintenfleckigen Fingern.",
    fr: "Le givre scelle le col avant le couchant. Elle chante avec dix doigts tachés d’encre.",
    zh: "天未黑，霜已封关。她用沾满墨迹的十指歌唱。",
    jp: "日暮れを待たず、霜が峠を閉ざす。彼女はインクに染まった十本の指で歌う。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
  printedKeywords: [],
  force: 3,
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
          amount: 3,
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
    combatFlags: ["CannotAttackAlone"],
  },
} satisfies IMythosOriginalEntry;

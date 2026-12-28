import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "151",
  name: {
    en: "Silent Chorister of Foxwalk",
    es: "Corista silente de Senda del Zorro",
    de: "Stumme Chorsängerin von Fuchssteg",
    fr: "Choriste muette de Passe-Renard",
    zh: "狐栈道的无声歌者",
    jp: "狐の渡りの無言の聖歌隊員",
  },
  flavor: {
    en: "One loose plank betrays every footstep. She sings with ten ink-stained fingers.",
    es: "Una tabla suelta delata cada paso. Canta con diez dedos manchados de tinta.",
    de: "Eine lose Planke verrät jeden Schritt. Sie singt mit zehn tintenfleckigen Fingern.",
    fr: "Une planche mal fixée trahit chaque pas. Elle chante avec dix doigts tachés d’encre.",
    zh: "一块松动的木板让每一步都无所遁形。她用沾满墨迹的十指歌唱。",
    jp: "緩んだ板が一歩ごとに鳴る。彼女はインクに染まった十本の指で歌う。",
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
    combatFlags: ["CannotAttackAlone"],
  },
} satisfies IMythosOriginalEntry;

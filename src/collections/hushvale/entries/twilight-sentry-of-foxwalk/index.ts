import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "148",
  name: {
    en: "Twilight Sentry of Foxwalk",
    es: "Centinela crepuscular de Senda del Zorro",
    de: "Dämmerwache von Fuchssteg",
    fr: "Sentinelle du crépuscule de Passe-Renard",
    zh: "狐栈道的暮色哨兵",
    jp: "狐の渡りの黄昏の番兵",
  },
  flavor: {
    en: "One loose plank betrays every footstep. Her watch begins at the first violet shadow.",
    es: "Una tabla suelta delata cada paso. Su guardia empieza con la primera sombra violeta.",
    de: "Eine lose Planke verrät jeden Schritt. Mit dem ersten violetten Schatten beginnt ihre Wache.",
    fr: "Une planche mal fixée trahit chaque pas. Sa garde commence à la première ombre violette.",
    zh: "一块松动的木板让每一步都无所遁形。第一抹紫影出现，她便上岗。",
    jp: "緩んだ板が一歩ごとに鳴る。最初の紫の影が差すと、彼女の当番が始まる。",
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
  cost: 2,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;

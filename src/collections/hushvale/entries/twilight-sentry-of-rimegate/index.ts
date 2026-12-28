import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "052",
  name: {
    en: "Twilight Sentry of Rimegate",
    es: "Centinela crepuscular de Puerta de Escarcha",
    de: "Dämmerwache von Reiftor",
    fr: "Sentinelle du crépuscule de Porte-Givre",
    zh: "霜关的暮色哨兵",
    jp: "霜ヶ関の黄昏の番兵",
  },
  flavor: {
    en: "Frost seals the pass before sundown. Her watch begins at the first violet shadow.",
    es: "La escarcha sella el paso antes del ocaso. Su guardia empieza con la primera sombra violeta.",
    de: "Noch vor Sonnenuntergang versiegelt Reif den Pass. Mit dem ersten violetten Schatten beginnt ihre Wache.",
    fr: "Le givre scelle le col avant le couchant. Sa garde commence à la première ombre violette.",
    zh: "天未黑，霜已封关。第一抹紫影出现，她便上岗。",
    jp: "日暮れを待たず、霜が峠を閉ざす。最初の紫の影が差すと、彼女の当番が始まる。",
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
          kind: "mill-opponent",
          amount: 1,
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
  abilityFamilies: ["attack-or-block", "damage-or-reflection", "draw"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;

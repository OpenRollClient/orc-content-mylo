import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "212",
  name: {
    en: "Twilight Sentry of Threadbridge",
    es: "Centinela crepuscular de Puente de Hilo",
    de: "Dämmerwache von Fadenbrück",
    fr: "Sentinelle du crépuscule de Pont-de-Fil",
    zh: "一丝桥的暮色哨兵",
    jp: "糸橋の黄昏の番兵",
  },
  flavor: {
    en: "The ropes hum above a mile of mist. Her watch begins at the first violet shadow.",
    es: "Las cuerdas zumban sobre un abismo de niebla. Su guardia empieza con la primera sombra violeta.",
    de: "Über dem Nebelabgrund summen die Seile. Mit dem ersten violetten Schatten beginnt ihre Wache.",
    fr: "Les cordes vibrent au-dessus d’un gouffre de brume. Sa garde commence à la première ombre violette.",
    zh: "绳索在万丈雾海上嗡鸣。第一抹紫影出现，她便上岗。",
    jp: "深い霧の谷に吊り縄の唸りが響く。最初の紫の影が差すと、彼女の当番が始まる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: ["Fury"],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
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
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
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

import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "068",
  name: {
    en: "Twilight Sentry of Bronzefalls",
    es: "Centinela crepuscular de Salto de Bronce",
    de: "Dämmerwache von Bronzefall",
    fr: "Sentinelle du crépuscule de Saut de Bronze",
    zh: "鸣铜瀑的暮色哨兵",
    jp: "鳴金滝の黄昏の番兵",
  },
  flavor: {
    en: "The waterfall covers a hundred songs. Her watch begins at the first violet shadow.",
    es: "La cascada disimula cien canciones. Su guardia empieza con la primera sombra violeta.",
    de: "Der Wasserfall übertönt hundert Lieder. Mit dem ersten violetten Schatten beginnt ihre Wache.",
    fr: "La cascade couvre cent chansons. Sa garde commence à la première ombre violette.",
    zh: "瀑声掩住百首歌。第一抹紫影出现，她便上岗。",
    jp: "滝音が百の歌をかき消す。最初の紫の影が差すと、彼女の当番が始まる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: [],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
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
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-with-weapon",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;

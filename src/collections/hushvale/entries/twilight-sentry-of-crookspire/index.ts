import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "004",
  name: {
    en: "Twilight Sentry of Crookspire",
    es: "Centinela crepuscular de Picotorcido",
    de: "Dämmerwache von Krummspitz",
    fr: "Sentinelle du crépuscule de Pic-Courbe",
    zh: "曲峰塔的暮色哨兵",
    jp: "曲がり峰の黄昏の番兵",
  },
  flavor: {
    en: "The tower leans in to listen. Her watch begins at the first violet shadow.",
    es: "La torre se inclina para escuchar. Su guardia empieza con la primera sombra violeta.",
    de: "Der Turm neigt sich, um zu lauschen. Mit dem ersten violetten Schatten beginnt ihre Wache.",
    fr: "La tour se penche pour écouter. Sa garde commence à la première ombre violette.",
    zh: "高塔侧身倾听。第一抹紫影出现，她便上岗。",
    jp: "塔は耳を澄ませて身を傾ける。最初の紫の影が差すと、彼女の当番が始まる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
  printedKeywords: [],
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
  abilityFamilies: ["damage-or-reflection", "modify-force"],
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

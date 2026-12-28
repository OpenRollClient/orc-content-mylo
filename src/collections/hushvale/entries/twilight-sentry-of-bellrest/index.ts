import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "164",
  name: {
    en: "Twilight Sentry of Bellrest",
    es: "Centinela crepuscular de Campanadormida",
    de: "Dämmerwache von Glockenruh",
    fr: "Sentinelle du crépuscule de Cloche-Dormante",
    zh: "眠钟寺的暮色哨兵",
    jp: "眠り鐘の黄昏の番兵",
  },
  flavor: {
    en: "The monks buried the clappers in spring. Her watch begins at the first violet shadow.",
    es: "Los monjes enterraron los badajos en primavera. Su guardia empieza con la primera sombra violeta.",
    de: "Im Frühling begruben die Mönche die Klöppel. Mit dem ersten violetten Schatten beginnt ihre Wache.",
    fr: "Au printemps, les moines ont enterré les battants des cloches. Sa garde commence à la première ombre violette.",
    zh: "僧人们在春天埋了钟舌。第一抹紫影出现，她便上岗。",
    jp: "春、僧たちは鐘の舌を土に埋めた。最初の紫の影が差すと、彼女の当番が始まる。",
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
  abilityFamilies: ["modify-force", "draw"],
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

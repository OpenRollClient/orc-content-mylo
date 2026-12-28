import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "132",
  name: {
    en: "Twilight Sentry of Coppermouth",
    es: "Centinela crepuscular de Bocacobre",
    de: "Dämmerwache von Kupferschlund",
    fr: "Sentinelle du crépuscule de Gueule-de-Cuivre",
    zh: "赤铜窟的暮色哨兵",
    jp: "赤銅洞の黄昏の番兵",
  },
  flavor: {
    en: "Miners tap their news through the rock. Her watch begins at the first violet shadow.",
    es: "Los mineros se pasan noticias a golpes en la roca. Su guardia empieza con la primera sombra violeta.",
    de: "Die Bergleute klopfen Nachrichten durchs Gestein. Mit dem ersten violetten Schatten beginnt ihre Wache.",
    fr: "Les mineurs transmettent les nouvelles en frappant la roche. Sa garde commence à la première ombre violette.",
    zh: "矿工敲着岩壁传消息。第一抹紫影出现，她便上岗。",
    jp: "鉱夫は岩を叩いて便りを送る。最初の紫の影が差すと、彼女の当番が始まる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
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
  abilityFamilies: ["modify-force", "damage-or-reflection", "draw"],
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

import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "180",
  name: {
    en: "Twilight Sentry of Whitequarry",
    es: "Centinela crepuscular de Canterablanca",
    de: "Dämmerwache von Weißbruch",
    fr: "Sentinelle du crépuscule de Taille-Blanche",
    zh: "白石场的暮色哨兵",
    jp: "白石切場の黄昏の番兵",
  },
  flavor: {
    en: "Chisel marks record the first ban on music. Her watch begins at the first violet shadow.",
    es: "Las marcas del cincel recuerdan la primera prohibición de la música. Su guardia empieza con la primera sombra violeta.",
    de: "Im Stein steht noch das erste Musikverbot. Mit dem ersten violetten Schatten beginnt ihre Wache.",
    fr: "Le premier édit contre la musique reste gravé dans la pierre. Sa garde commence à la première ombre violette.",
    zh: "第一道禁乐令还刻在石上。第一抹紫影出现，她便上岗。",
    jp: "最初の音楽禁止令が今も岩に刻まれている。最初の紫の影が差すと、彼女の当番が始まる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
  printedKeywords: ["Fury"],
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
  abilityFamilies: ["attack-or-block", "damage-or-reflection", "draw"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;

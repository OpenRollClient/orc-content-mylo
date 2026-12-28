import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "116",
  name: {
    en: "Twilight Sentry of Blackreed",
    es: "Centinela crepuscular de Junconegro",
    de: "Dämmerwache von Schwarzried",
    fr: "Sentinelle du crépuscule de Roseau-Noir",
    zh: "墨苇滩的暮色哨兵",
    jp: "黒葦原の黄昏の番兵",
  },
  flavor: {
    en: "The wind still plays the outlawed flutes. Her watch begins at the first violet shadow.",
    es: "El viento aún toca las flautas prohibidas. Su guardia empieza con la primera sombra violeta.",
    de: "Der Wind spielt noch immer die verbotenen Flöten. Mit dem ersten violetten Schatten beginnt ihre Wache.",
    fr: "Le vent joue encore des flûtes interdites. Sa garde commence à la première ombre violette.",
    zh: "风还在吹那些被禁的笛子。第一抹紫影出现，她便上岗。",
    jp: "風は今も禁じられた笛を吹く。最初の紫の影が差すと、彼女の当番が始まる。",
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
  abilityFamilies: ["modify-force", "attack-or-block", "draw"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;

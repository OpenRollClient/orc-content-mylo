import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "196",
  name: {
    en: "Twilight Sentry of Thorncourt",
    es: "Centinela crepuscular de Patio de Zarzas",
    de: "Dämmerwache von Dornhof",
    fr: "Sentinelle du crépuscule de Cour-des-Ronces",
    zh: "荆棘庭的暮色哨兵",
    jp: "茨の庭の黄昏の番兵",
  },
  flavor: {
    en: "The judges fine the thrushes every dawn. Her watch begins at the first violet shadow.",
    es: "Los jueces multan a los zorzales cada amanecer. Su guardia empieza con la primera sombra violeta.",
    de: "Jeden Morgen verhängen die Richter Geldstrafen gegen die Drosseln. Mit dem ersten violetten Schatten beginnt ihre Wache.",
    fr: "Chaque matin, les juges mettent les grives à l’amende. Sa garde commence à la première ombre violette.",
    zh: "每天清晨，法官都给画眉鸟开罚单。第一抹紫影出现，她便上岗。",
    jp: "毎朝、裁判官はツグミに罰金を科す。最初の紫の影が差すと、彼女の当番が始まる。",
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
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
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
  abilityFamilies: [
    "modify-force",
    "mill",
    "generate-resource",
    "damage-or-reflection",
  ],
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

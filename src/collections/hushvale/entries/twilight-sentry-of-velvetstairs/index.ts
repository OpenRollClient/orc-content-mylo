import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "036",
  name: {
    en: "Twilight Sentry of Velvetstairs",
    es: "Centinela crepuscular de Gradas de Terciopelo",
    de: "Dämmerwache von Samtstiege",
    fr: "Sentinelle du crépuscule de Marches de Velours",
    zh: "绒阶巷的暮色哨兵",
    jp: "ビロード坂の黄昏の番兵",
  },
  flavor: {
    en: "Even the steps wear slippers here. Her watch begins at the first violet shadow.",
    es: "Aquí hasta los peldaños llevan pantuflas. Su guardia empieza con la primera sombra violeta.",
    de: "Hier tragen selbst die Stufen Pantoffeln. Mit dem ersten violetten Schatten beginnt ihre Wache.",
    fr: "Ici, même les marches portent des chaussons. Sa garde commence à la première ombre violette.",
    zh: "这里连台阶都穿着软底鞋。第一抹紫影出现，她便上岗。",
    jp: "ここでは石段まで上履きを履く。最初の紫の影が差すと、彼女の当番が始まる。",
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

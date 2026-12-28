import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "100",
  name: {
    en: "Twilight Sentry of Ravenseam",
    es: "Centinela crepuscular de Costura del Cuervo",
    de: "Dämmerwache von Rabensaum",
    fr: "Sentinelle du crépuscule de Fil-de-Corbeau",
    zh: "鸦羽坊的暮色哨兵",
    jp: "烏縫町の黄昏の番兵",
  },
  flavor: {
    en: "The tailors sew tunes into coat linings. Her watch begins at the first violet shadow.",
    es: "Los sastres cosen melodías en los forros de los abrigos. Su guardia empieza con la primera sombra violeta.",
    de: "Die Schneider nähen Melodien ins Mantelfutter. Mit dem ersten violetten Schatten beginnt ihre Wache.",
    fr: "Les tailleurs cousent des airs dans les doublures des manteaux. Sa garde commence à la première ombre violette.",
    zh: "裁缝把曲调缝进大衣的里子。第一抹紫影出现，她便上岗。",
    jp: "仕立屋は外套の裏地に旋律を縫い込む。最初の紫の影が差すと、彼女の当番が始まる。",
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

import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "084",
  name: {
    en: "Twilight Sentry of Lastlight",
    es: "Centinela crepuscular de Luz Postrera",
    de: "Dämmerwache von Spätlicht",
    fr: "Sentinelle du crépuscule de Clairsoir",
    zh: "余照台的暮色哨兵",
    jp: "残照台の黄昏の番兵",
  },
  flavor: {
    en: "The last sun lingers on a single roof. Her watch begins at the first violet shadow.",
    es: "El último rayo se demora en un solo tejado. Su guardia empieza con la primera sombra violeta.",
    de: "Ein letzter Sonnenstrahl verweilt auf einem einzigen Dach. Mit dem ersten violetten Schatten beginnt ihre Wache.",
    fr: "Le dernier rayon s’attarde sur un seul toit. Sa garde commence à la première ombre violette.",
    zh: "夕阳只留恋一处屋顶。第一抹紫影出现，她便上岗。",
    jp: "夕日は一軒の屋根にだけ残る。最初の紫の影が差すと、彼女の当番が始まる。",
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
  abilityFamilies: ["damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;

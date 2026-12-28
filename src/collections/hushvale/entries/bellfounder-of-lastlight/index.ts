import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "082",
  name: {
    en: "Bellfounder of Lastlight",
    es: "Fundidora de campanas de Luz Postrera",
    de: "Glockengießerin von Spätlicht",
    fr: "Fondeuse campanaire de Clairsoir",
    zh: "余照台的铸钟师",
    jp: "残照台の鐘鋳師",
  },
  flavor: {
    en: "The last sun lingers on a single roof. She knows a cracked bell by touch.",
    es: "El último rayo se demora en un solo tejado. Reconoce una campana rajada al tacto.",
    de: "Ein letzter Sonnenstrahl verweilt auf einem einzigen Dach. Einen Riss in der Glocke spürt sie mit den Fingern.",
    fr: "Le dernier rayon s’attarde sur un seul toit. Elle reconnaît une cloche fêlée au toucher.",
    zh: "夕阳只留恋一处屋顶。她一摸就知道钟裂没裂。",
    jp: "夕日は一軒の屋根にだけ残る。彼女は手触りだけで鐘のひびを見抜く。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

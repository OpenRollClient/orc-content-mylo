import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "092",
  name: {
    en: "Stolen Refrain of Lastlight",
    es: "Estribillo robado de Luz Postrera",
    de: "Gestohlener Kehrreim von Spätlicht",
    fr: "Refrain volé de Clairsoir",
    zh: "余照台的失窃副歌",
    jp: "残照台の盗まれた旋律",
  },
  flavor: {
    en: "The last sun lingers on a single roof. A stranger’s lips know the missing verse.",
    es: "El último rayo se demora en un solo tejado. Unos labios ajenos conocen el verso perdido.",
    de: "Ein letzter Sonnenstrahl verweilt auf einem einzigen Dach. Fremde Lippen kennen den verlorenen Vers.",
    fr: "Le dernier rayon s’attarde sur un seul toit. Des lèvres inconnues connaissent le vers perdu.",
    zh: "夕阳只留恋一处屋顶。陌生人的双唇记得那句失落的歌词。",
    jp: "夕日は一軒の屋根にだけ残る。見知らぬ人の唇が、消えた一節を覚えている。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 2,
        },
        {
          kind: "mill-opponent",
          amount: 5,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

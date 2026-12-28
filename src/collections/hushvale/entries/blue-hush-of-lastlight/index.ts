import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "091",
  name: {
    en: "Blue Hush of Lastlight",
    es: "Silencio azul de Luz Postrera",
    de: "Blaue Stille von Spätlicht",
    fr: "Silence bleu de Clairsoir",
    zh: "余照台的湛蓝静咒",
    jp: "残照台の蒼き静寂",
  },
  flavor: {
    en: "The last sun lingers on a single roof. Silence pools like ink in an open palm.",
    es: "El último rayo se demora en un solo tejado. El silencio se encharca como tinta en la palma abierta.",
    de: "Ein letzter Sonnenstrahl verweilt auf einem einzigen Dach. Wie Tinte sammelt sich Stille in der offenen Hand.",
    fr: "Le dernier rayon s’attarde sur un seul toit. Le silence s’amasse comme de l’encre au creux de la main.",
    zh: "夕阳只留恋一处屋顶。寂静如墨，积在摊开的掌心。",
    jp: "夕日は一軒の屋根にだけ残る。開いた手のひらに静けさが墨のように溜まる。",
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
  cost: 2,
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
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

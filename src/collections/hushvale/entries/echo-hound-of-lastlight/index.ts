import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "086",
  name: {
    en: "Echo Hound of Lastlight",
    es: "Sabueso de ecos de Luz Postrera",
    de: "Echohund von Spätlicht",
    fr: "Limier des échos de Clairsoir",
    zh: "余照台的追声犬",
    jp: "残照台のこだま猟犬",
  },
  flavor: {
    en: "The last sun lingers on a single roof. One ear follows the singer, the other the song.",
    es: "El último rayo se demora en un solo tejado. Una oreja sigue al cantante y la otra, al canto.",
    de: "Ein letzter Sonnenstrahl verweilt auf einem einzigen Dach. Ein Ohr folgt dem Sänger, das andere dem Lied.",
    fr: "Le dernier rayon s’attarde sur un seul toit. Une oreille suit le chanteur, l’autre la chanson.",
    zh: "夕阳只留恋一处屋顶。一只耳朵追歌者，另一只追歌声。",
    jp: "夕日は一軒の屋根にだけ残る。片耳は歌い手を、もう片耳は歌を追う。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
      usesPerTurn: 1,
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
  abilityFamilies: ["damage-or-reflection", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

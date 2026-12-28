import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "134",
  name: {
    en: "Echo Hound of Coppermouth",
    es: "Sabueso de ecos de Bocacobre",
    de: "Echohund von Kupferschlund",
    fr: "Limier des échos de Gueule-de-Cuivre",
    zh: "赤铜窟的追声犬",
    jp: "赤銅洞のこだま猟犬",
  },
  flavor: {
    en: "Miners tap their news through the rock. One ear follows the singer, the other the song.",
    es: "Los mineros se pasan noticias a golpes en la roca. Una oreja sigue al cantante y la otra, al canto.",
    de: "Die Bergleute klopfen Nachrichten durchs Gestein. Ein Ohr folgt dem Sänger, das andere dem Lied.",
    fr: "Les mineurs transmettent les nouvelles en frappant la roche. Une oreille suit le chanteur, l’autre la chanson.",
    zh: "矿工敲着岩壁传消息。一只耳朵追歌者，另一只追歌声。",
    jp: "鉱夫は岩を叩いて便りを送る。片耳は歌い手を、もう片耳は歌を追う。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

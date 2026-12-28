import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "182",
  name: {
    en: "Echo Hound of Whitequarry",
    es: "Sabueso de ecos de Canterablanca",
    de: "Echohund von Weißbruch",
    fr: "Limier des échos de Taille-Blanche",
    zh: "白石场的追声犬",
    jp: "白石切場のこだま猟犬",
  },
  flavor: {
    en: "Chisel marks record the first ban on music. One ear follows the singer, the other the song.",
    es: "Las marcas del cincel recuerdan la primera prohibición de la música. Una oreja sigue al cantante y la otra, al canto.",
    de: "Im Stein steht noch das erste Musikverbot. Ein Ohr folgt dem Sänger, das andere dem Lied.",
    fr: "Le premier édit contre la musique reste gravé dans la pierre. Une oreille suit le chanteur, l’autre la chanson.",
    zh: "第一道禁乐令还刻在石上。一只耳朵追歌者，另一只追歌声。",
    jp: "最初の音楽禁止令が今も岩に刻まれている。片耳は歌い手を、もう片耳は歌を追う。",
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
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 2,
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
  abilityFamilies: ["mill", "damage-or-reflection", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

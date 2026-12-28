import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "006",
  name: {
    en: "Echo Hound of Crookspire",
    es: "Sabueso de ecos de Picotorcido",
    de: "Echohund von Krummspitz",
    fr: "Limier des échos de Pic-Courbe",
    zh: "曲峰塔的追声犬",
    jp: "曲がり峰のこだま猟犬",
  },
  flavor: {
    en: "The tower leans in to listen. One ear follows the singer, the other the song.",
    es: "La torre se inclina para escuchar. Una oreja sigue al cantante y la otra, al canto.",
    de: "Der Turm neigt sich, um zu lauschen. Ein Ohr folgt dem Sänger, das andere dem Lied.",
    fr: "La tour se penche pour écouter. Une oreille suit le chanteur, l’autre la chanson.",
    zh: "高塔侧身倾听。一只耳朵追歌者，另一只追歌声。",
    jp: "塔は耳を澄ませて身を傾ける。片耳は歌い手を、もう片耳は歌を追う。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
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

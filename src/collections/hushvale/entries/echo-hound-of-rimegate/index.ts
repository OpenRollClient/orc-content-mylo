import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "054",
  name: {
    en: "Echo Hound of Rimegate",
    es: "Sabueso de ecos de Puerta de Escarcha",
    de: "Echohund von Reiftor",
    fr: "Limier des échos de Porte-Givre",
    zh: "霜关的追声犬",
    jp: "霜ヶ関のこだま猟犬",
  },
  flavor: {
    en: "Frost seals the pass before sundown. One ear follows the singer, the other the song.",
    es: "La escarcha sella el paso antes del ocaso. Una oreja sigue al cantante y la otra, al canto.",
    de: "Noch vor Sonnenuntergang versiegelt Reif den Pass. Ein Ohr folgt dem Sänger, das andere dem Lied.",
    fr: "Le givre scelle le col avant le couchant. Une oreille suit le chanteur, l’autre la chanson.",
    zh: "天未黑，霜已封关。一只耳朵追歌者，另一只追歌声。",
    jp: "日暮れを待たず、霜が峠を閉ざす。片耳は歌い手を、もう片耳は歌を追う。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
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
  ],
  abilityFamilies: ["mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

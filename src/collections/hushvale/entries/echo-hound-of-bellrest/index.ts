import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "166",
  name: {
    en: "Echo Hound of Bellrest",
    es: "Sabueso de ecos de Campanadormida",
    de: "Echohund von Glockenruh",
    fr: "Limier des échos de Cloche-Dormante",
    zh: "眠钟寺的追声犬",
    jp: "眠り鐘のこだま猟犬",
  },
  flavor: {
    en: "The monks buried the clappers in spring. One ear follows the singer, the other the song.",
    es: "Los monjes enterraron los badajos en primavera. Una oreja sigue al cantante y la otra, al canto.",
    de: "Im Frühling begruben die Mönche die Klöppel. Ein Ohr folgt dem Sänger, das andere dem Lied.",
    fr: "Au printemps, les moines ont enterré les battants des cloches. Une oreille suit le chanteur, l’autre la chanson.",
    zh: "僧人们在春天埋了钟舌。一只耳朵追歌者，另一只追歌声。",
    jp: "春、僧たちは鐘の舌を土に埋めた。片耳は歌い手を、もう片耳は歌を追う。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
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
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockMultiple"],
  },
} satisfies IMythosOriginalEntry;

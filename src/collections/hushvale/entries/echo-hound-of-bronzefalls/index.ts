import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "070",
  name: {
    en: "Echo Hound of Bronzefalls",
    es: "Sabueso de ecos de Salto de Bronce",
    de: "Echohund von Bronzefall",
    fr: "Limier des échos de Saut de Bronze",
    zh: "鸣铜瀑的追声犬",
    jp: "鳴金滝のこだま猟犬",
  },
  flavor: {
    en: "The waterfall covers a hundred songs. One ear follows the singer, the other the song.",
    es: "La cascada disimula cien canciones. Una oreja sigue al cantante y la otra, al canto.",
    de: "Der Wasserfall übertönt hundert Lieder. Ein Ohr folgt dem Sänger, das andere dem Lied.",
    fr: "La cascade couvre cent chansons. Une oreille suit le chanteur, l’autre la chanson.",
    zh: "瀑声掩住百首歌。一只耳朵追歌者，另一只追歌声。",
    jp: "滝音が百の歌をかき消す。片耳は歌い手を、もう片耳は歌を追う。",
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
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockMultiple"],
  },
} satisfies IMythosOriginalEntry;

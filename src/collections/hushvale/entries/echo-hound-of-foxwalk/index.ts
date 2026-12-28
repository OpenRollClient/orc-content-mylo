import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "150",
  name: {
    en: "Echo Hound of Foxwalk",
    es: "Sabueso de ecos de Senda del Zorro",
    de: "Echohund von Fuchssteg",
    fr: "Limier des échos de Passe-Renard",
    zh: "狐栈道的追声犬",
    jp: "狐の渡りのこだま猟犬",
  },
  flavor: {
    en: "One loose plank betrays every footstep. One ear follows the singer, the other the song.",
    es: "Una tabla suelta delata cada paso. Una oreja sigue al cantante y la otra, al canto.",
    de: "Eine lose Planke verrät jeden Schritt. Ein Ohr folgt dem Sänger, das andere dem Lied.",
    fr: "Une planche mal fixée trahit chaque pas. Une oreille suit le chanteur, l’autre la chanson.",
    zh: "一块松动的木板让每一步都无所遁形。一只耳朵追歌者，另一只追歌声。",
    jp: "緩んだ板が一歩ごとに鳴る。片耳は歌い手を、もう片耳は歌を追う。",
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
          kind: "mill-opponent",
          amount: 1,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

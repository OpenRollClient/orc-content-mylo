import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "118",
  name: {
    en: "Echo Hound of Blackreed",
    es: "Sabueso de ecos de Junconegro",
    de: "Echohund von Schwarzried",
    fr: "Limier des échos de Roseau-Noir",
    zh: "墨苇滩的追声犬",
    jp: "黒葦原のこだま猟犬",
  },
  flavor: {
    en: "The wind still plays the outlawed flutes. One ear follows the singer, the other the song.",
    es: "El viento aún toca las flautas prohibidas. Una oreja sigue al cantante y la otra, al canto.",
    de: "Der Wind spielt noch immer die verbotenen Flöten. Ein Ohr folgt dem Sänger, das andere dem Lied.",
    fr: "Le vent joue encore des flûtes interdites. Une oreille suit le chanteur, l’autre la chanson.",
    zh: "风还在吹那些被禁的笛子。一只耳朵追歌者，另一只追歌声。",
    jp: "風は今も禁じられた笛を吹く。片耳は歌い手を、もう片耳は歌を追う。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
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
  abilityFamilies: ["mill", "damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockMultiple"],
  },
} satisfies IMythosOriginalEntry;

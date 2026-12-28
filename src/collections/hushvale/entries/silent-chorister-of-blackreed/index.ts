import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "119",
  name: {
    en: "Silent Chorister of Blackreed",
    es: "Corista silente de Junconegro",
    de: "Stumme Chorsängerin von Schwarzried",
    fr: "Choriste muette de Roseau-Noir",
    zh: "墨苇滩的无声歌者",
    jp: "黒葦原の無言の聖歌隊員",
  },
  flavor: {
    en: "The wind still plays the outlawed flutes. She sings with ten ink-stained fingers.",
    es: "El viento aún toca las flautas prohibidas. Canta con diez dedos manchados de tinta.",
    de: "Der Wind spielt noch immer die verbotenen Flöten. Sie singt mit zehn tintenfleckigen Fingern.",
    fr: "Le vent joue encore des flûtes interdites. Elle chante avec dix doigts tachés d’encre.",
    zh: "风还在吹那些被禁的笛子。她用沾满墨迹的十指歌唱。",
    jp: "風は今も禁じられた笛を吹く。彼女はインクに染まった十本の指で歌う。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: [],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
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
  abilityFamilies: ["modify-force", "attack-or-block", "draw"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CannotAttackAlone"],
  },
} satisfies IMythosOriginalEntry;

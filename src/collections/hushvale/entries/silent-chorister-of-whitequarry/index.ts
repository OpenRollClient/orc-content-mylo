import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "183",
  name: {
    en: "Silent Chorister of Whitequarry",
    es: "Corista silente de Canterablanca",
    de: "Stumme Chorsängerin von Weißbruch",
    fr: "Choriste muette de Taille-Blanche",
    zh: "白石场的无声歌者",
    jp: "白石切場の無言の聖歌隊員",
  },
  flavor: {
    en: "Chisel marks record the first ban on music. She sings with ten ink-stained fingers.",
    es: "Las marcas del cincel recuerdan la primera prohibición de la música. Canta con diez dedos manchados de tinta.",
    de: "Im Stein steht noch das erste Musikverbot. Sie singt mit zehn tintenfleckigen Fingern.",
    fr: "Le premier édit contre la musique reste gravé dans la pierre. Elle chante avec dix doigts tachés d’encre.",
    zh: "第一道禁乐令还刻在石上。她用沾满墨迹的十指歌唱。",
    jp: "最初の音楽禁止令が今も岩に刻まれている。彼女はインクに染まった十本の指で歌う。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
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
          amount: 2,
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

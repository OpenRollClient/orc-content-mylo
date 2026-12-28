import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "140",
  name: {
    en: "Falling Fire of Ghostcomb",
    es: "Fuego descendente de Cresta Fantasma",
    de: "Fallendes Feuer von Geisterkamm",
    fr: "Pluie de feu de Crête Fantôme",
    zh: "幽灵岭的坠火",
    jp: "幻の尾根の降り注ぐ火",
  },
  flavor: {
    en: "Wind whistles through a row of empty towers. The snow hisses under a copper sky.",
    es: "El viento silba entre torres vacías. La nieve sisea bajo un cielo cobrizo.",
    de: "Der Wind pfeift durch leere Türme. Unter kupfernem Himmel zischt der Schnee.",
    fr: "Le vent siffle entre les tours désertes. La neige grésille sous un ciel cuivré.",
    zh: "风穿过一排空塔，发出长啸。铜色的天空下，积雪嘶嘶作响。",
    jp: "無人の塔の間で風がうなる。銅色の空の下で雪が音を立てて溶ける。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 5,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

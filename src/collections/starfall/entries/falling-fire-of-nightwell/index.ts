import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "028",
  name: {
    en: "Falling Fire of Nightwell",
    es: "Fuego descendente de Pozonoche",
    de: "Fallendes Feuer von Nachtbrunn",
    fr: "Pluie de feu de Puits-de-Nuit",
    zh: "夜井的坠火",
    jp: "夜の井戸の降り注ぐ火",
  },
  flavor: {
    en: "Stars shine in the well at noon. The snow hisses under a copper sky.",
    es: "Las estrellas brillan en el pozo a mediodía. La nieve sisea bajo un cielo cobrizo.",
    de: "Mittags leuchten Sterne im Brunnen. Unter kupfernem Himmel zischt der Schnee.",
    fr: "À midi, des étoiles brillent dans le puits. La neige grésille sous un ciel cuivré.",
    zh: "正午，井中仍有星光。铜色的天空下，积雪嘶嘶作响。",
    jp: "真昼でも井戸の中に星が光る。銅色の空の下で雪が音を立てて溶ける。",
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
  cost: 3,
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
          amount: 4,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

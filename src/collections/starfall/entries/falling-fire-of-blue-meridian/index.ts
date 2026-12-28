import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "060",
  name: {
    en: "Falling Fire of Blue Meridian",
    es: "Fuego descendente de Meridiano Azul",
    de: "Fallendes Feuer von Blaumeridian",
    fr: "Pluie de feu de Méridien Bleu",
    zh: "蓝子午线的坠火",
    jp: "青の子午線の降り注ぐ火",
  },
  flavor: {
    en: "A cobalt line divides the ruins. The snow hisses under a copper sky.",
    es: "Una línea de cobalto divide las ruinas. La nieve sisea bajo un cielo cobrizo.",
    de: "Eine kobaltblaue Linie teilt die Ruinen. Unter kupfernem Himmel zischt der Schnee.",
    fr: "Un trait bleu cobalt divise les ruines. La neige grésille sous un ciel cuivré.",
    zh: "一道钴蓝色的线横贯废墟。铜色的天空下，积雪嘶嘶作响。",
    jp: "瑠璃色の線が廃墟を二分する。銅色の空の下で雪が音を立てて溶ける。",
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
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

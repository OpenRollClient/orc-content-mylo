import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "156",
  name: {
    en: "Falling Fire of Dawnscar",
    es: "Fuego descendente de Cicatriz del Alba",
    de: "Fallendes Feuer von Morgennarbe",
    fr: "Pluie de feu de Cicatrice du Jour",
    zh: "晓痕谷的坠火",
    jp: "暁の傷跡の降り注ぐ火",
  },
  flavor: {
    en: "The crater still glows before sunrise. The snow hisses under a copper sky.",
    es: "El cráter aún brilla antes del amanecer. La nieve sisea bajo un cielo cobrizo.",
    de: "Vor Sonnenaufgang glüht der Krater noch immer. Unter kupfernem Himmel zischt der Schnee.",
    fr: "Le cratère luit encore avant l’aube. La neige grésille sous un ciel cuivré.",
    zh: "日出前，陨坑仍泛着微光。铜色的天空下，积雪嘶嘶作响。",
    jp: "日の出前には今も隕石孔が光る。銅色の空の下で雪が音を立てて溶ける。",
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
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 2,
        },
        {
          kind: "mill-opponent",
          amount: 4,
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

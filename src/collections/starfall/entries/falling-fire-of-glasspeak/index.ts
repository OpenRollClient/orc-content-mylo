import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "012",
  name: {
    en: "Falling Fire of Glasspeak",
    es: "Fuego descendente de Picocristal",
    de: "Fallendes Feuer von Glasgipfel",
    fr: "Pluie de feu de Pic-de-Verre",
    zh: "琉璃峰的坠火",
    jp: "硝子峰の降り注ぐ火",
  },
  flavor: {
    en: "The summit was once a lens. The snow hisses under a copper sky.",
    es: "La cima fue una lente. La nieve sisea bajo un cielo cobrizo.",
    de: "Der Gipfel war einst eine Linse. Unter kupfernem Himmel zischt der Schnee.",
    fr: "Le sommet était jadis une lentille. La neige grésille sous un ciel cuivré.",
    zh: "山巅曾是一枚透镜。铜色的天空下，积雪嘶嘶作响。",
    jp: "山頂はかつて一枚のレンズだった。銅色の空の下で雪が音を立てて溶ける。",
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
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

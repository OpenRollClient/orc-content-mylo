import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "044",
  name: {
    en: "Falling Fire of Cinderwatch",
    es: "Fuego descendente de Vigía Gris",
    de: "Fallendes Feuer von Aschenwacht",
    fr: "Pluie de feu de Guet-de-Cendre",
    zh: "烬望台的坠火",
    jp: "灰の見張り台の降り注ぐ火",
  },
  flavor: {
    en: "Ash fills the old telescope. The snow hisses under a copper sky.",
    es: "La ceniza llena el viejo telescopio. La nieve sisea bajo un cielo cobrizo.",
    de: "Das alte Fernrohr ist voller Asche. Unter kupfernem Himmel zischt der Schnee.",
    fr: "Le vieux télescope est plein de cendres. La neige grésille sous un ciel cuivré.",
    zh: "旧望远镜里积满了灰烬。铜色的天空下，积雪嘶嘶作响。",
    jp: "古い望遠鏡には灰が詰まっている。銅色の空の下で雪が音を立てて溶ける。",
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
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

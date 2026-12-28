import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "092",
  name: {
    en: "Rain Song of Redbark",
    es: "Canto de lluvia de Cortezaroja",
    de: "Regenlied von Rotrinde",
    fr: "Chant de pluie de Rouge-Écorce",
    zh: "赤皮村的唤雨歌",
    jp: "赤樹の村の雨の歌",
  },
  flavor: {
    en: "The infirmary smells of hot resin. The first drop finds a thirsty leaf.",
    es: "La enfermería huele a resina caliente. La primera gota encuentra una hoja sedienta.",
    de: "Die Krankenstube duftet nach warmem Harz. Der erste Tropfen findet ein durstiges Blatt.",
    fr: "L’infirmerie sent la résine chaude. La première goutte trouve une feuille assoiffée.",
    zh: "医舍里弥漫着热树脂的清香。第一滴雨落在干渴的叶子上。",
    jp: "療養所には温めた樹脂の香りが漂う。最初の一滴が渇いた葉に落ちる。",
  },
  source: {
    collection: "rootward",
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
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 3,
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

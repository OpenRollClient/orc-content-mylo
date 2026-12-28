import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "028",
  name: {
    en: "Rain Song of Rosethorn",
    es: "Canto de lluvia de Rosalzarza",
    de: "Regenlied von Rosendorn",
    fr: "Chant de pluie de Roncefleur",
    zh: "蔷棘堡的唤雨歌",
    jp: "茨の砦の雨の歌",
  },
  flavor: {
    en: "The watchtower blooms in winter. The first drop finds a thirsty leaf.",
    es: "La atalaya florece en invierno. La primera gota encuentra una hoja sedienta.",
    de: "Der Wachturm blüht im Winter. Der erste Tropfen findet ein durstiges Blatt.",
    fr: "La tour de guet fleurit en hiver. La première goutte trouve une feuille assoiffée.",
    zh: "望楼在严冬开花。第一滴雨落在干渴的叶子上。",
    jp: "冬になると物見塔に花が咲く。最初の一滴が渇いた葉に落ちる。",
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
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

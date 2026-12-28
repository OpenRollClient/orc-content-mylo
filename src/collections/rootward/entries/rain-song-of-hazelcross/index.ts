import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "060",
  name: {
    en: "Rain Song of Hazelcross",
    es: "Canto de lluvia de Cruceavellano",
    de: "Regenlied von Haselkreuz",
    fr: "Chant de pluie de Croix-Noisette",
    zh: "榛木关的唤雨歌",
    jp: "榛の辻の雨の歌",
  },
  flavor: {
    en: "Two roads cross on a living branch. The first drop finds a thirsty leaf.",
    es: "Dos caminos se cruzan en una rama viva. La primera gota encuentra una hoja sedienta.",
    de: "Auf einem lebenden Ast kreuzen sich zwei Wege. Der erste Tropfen findet ein durstiges Blatt.",
    fr: "Deux chemins se croisent sur une branche vivante. La première goutte trouve une feuille assoiffée.",
    zh: "两条路在活树枝上交会。第一滴雨落在干渴的叶子上。",
    jp: "生きた枝の上で二つの道が交わる。最初の一滴が渇いた葉に落ちる。",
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
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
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
  abilityFamilies: ["damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

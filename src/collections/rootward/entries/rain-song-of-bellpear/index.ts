import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "012",
  name: {
    en: "Rain Song of Bellpear",
    es: "Canto de lluvia de Peraclara",
    de: "Regenlied von Glockenbirn",
    fr: "Chant de pluie de Bellepoire",
    zh: "铃梨镇的唤雨歌",
    jp: "鐘梨の里の雨の歌",
  },
  flavor: {
    en: "The pears chime at every step. The first drop finds a thirsty leaf.",
    es: "Las peras repican a cada paso. La primera gota encuentra una hoja sedienta.",
    de: "Bei jedem Schritt läuten die Birnen. Der erste Tropfen findet ein durstiges Blatt.",
    fr: "À chaque pas, les poires tintent. La première goutte trouve une feuille assoiffée.",
    zh: "城每走一步，梨子便叮当作响。第一滴雨落在干渴的叶子上。",
    jp: "都が歩くたびに梨が鳴る。最初の一滴が渇いた葉に落ちる。",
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
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "076",
  name: {
    en: "Rain Song of Waxbridge",
    es: "Canto de lluvia de Puentecera",
    de: "Regenlied von Wachsbrück",
    fr: "Chant de pluie de Pont-de-Cire",
    zh: "蜡桥的唤雨歌",
    jp: "蜜蝋橋の雨の歌",
  },
  flavor: {
    en: "The bees mend the bridge each night. The first drop finds a thirsty leaf.",
    es: "Las abejas reparan el puente cada noche. La primera gota encuentra una hoja sedienta.",
    de: "Nachts flicken die Bienen die Brücke. Der erste Tropfen findet ein durstiges Blatt.",
    fr: "Chaque nuit, les abeilles réparent le pont. La première goutte trouve une feuille assoiffée.",
    zh: "每晚，蜜蜂都会修补桥面。第一滴雨落在干渴的叶子上。",
    jp: "夜ごと蜜蜂が橋を繕う。最初の一滴が渇いた葉に落ちる。",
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
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

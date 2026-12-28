import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "044",
  name: {
    en: "Rain Song of Plumhollow",
    es: "Canto de lluvia de Ciruelabaja",
    de: "Regenlied von Pflaumengrund",
    fr: "Chant de pluie de Valprune",
    zh: "梅谷的唤雨歌",
    jp: "梅の谷の雨の歌",
  },
  flavor: {
    en: "A single plum tree shades the market. The first drop finds a thirsty leaf.",
    es: "Un solo ciruelo da sombra al mercado. La primera gota encuentra una hoja sedienta.",
    de: "Ein einziger Pflaumenbaum beschattet den Markt. Der erste Tropfen findet ein durstiges Blatt.",
    fr: "Un seul prunier ombrage le marché. La première goutte trouve une feuille assoiffée.",
    zh: "一株梅树为整座集市遮阴。第一滴雨落在干渴的叶子上。",
    jp: "一本の梅の木が市場をすっぽり覆う。最初の一滴が渇いた葉に落ちる。",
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
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

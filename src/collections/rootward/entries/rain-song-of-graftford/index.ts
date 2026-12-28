import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "108",
  name: {
    en: "Rain Song of Graftford",
    es: "Canto de lluvia de Vadoinjerto",
    de: "Regenlied von Pfropffurt",
    fr: "Chant de pluie de Guégreffe",
    zh: "接枝渡的唤雨歌",
    jp: "接ぎ木の渡しの雨の歌",
  },
  flavor: {
    en: "Old roots still remember the riverbed. The first drop finds a thirsty leaf.",
    es: "Las raíces viejas aún recuerdan el cauce. La primera gota encuentra una hoja sedienta.",
    de: "Alte Wurzeln kennen noch das Flussbett. Der erste Tropfen findet ein durstiges Blatt.",
    fr: "Les vieilles racines se souviennent encore du lit de la rivière. La première goutte trouve une feuille assoiffée.",
    zh: "老根还记得河床的模样。第一滴雨落在干渴的叶子上。",
    jp: "古い根は今も川床を覚えている。最初の一滴が渇いた葉に落ちる。",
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
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

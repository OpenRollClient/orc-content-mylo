import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "124",
  name: {
    en: "Rain Song of Thistlegate",
    es: "Canto de lluvia de Portacardos",
    de: "Regenlied von Disteltor",
    fr: "Chant de pluie de Porte-Chardon",
    zh: "蓟门的唤雨歌",
    jp: "薊の門の雨の歌",
  },
  flavor: {
    en: "At dusk the gates fold like petals. The first drop finds a thirsty leaf.",
    es: "Al anochecer, las puertas se pliegan como pétalos. La primera gota encuentra una hoja sedienta.",
    de: "Abends schließen sich die Tore wie Blütenblätter. Der erste Tropfen findet ein durstiges Blatt.",
    fr: "Au crépuscule, les portes se replient comme des pétales. La première goutte trouve une feuille assoiffée.",
    zh: "暮色中，城门像花瓣一样合拢。第一滴雨落在干渴的叶子上。",
    jp: "日暮れには門が花びらのように閉じる。最初の一滴が渇いた葉に落ちる。",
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
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "123",
  name: {
    en: "Blue Hush of Blackreed",
    es: "Silencio azul de Junconegro",
    de: "Blaue Stille von Schwarzried",
    fr: "Silence bleu de Roseau-Noir",
    zh: "墨苇滩的湛蓝静咒",
    jp: "黒葦原の蒼き静寂",
  },
  flavor: {
    en: "The wind still plays the outlawed flutes. Silence pools like ink in an open palm.",
    es: "El viento aún toca las flautas prohibidas. El silencio se encharca como tinta en la palma abierta.",
    de: "Der Wind spielt noch immer die verbotenen Flöten. Wie Tinte sammelt sich Stille in der offenen Hand.",
    fr: "Le vent joue encore des flûtes interdites. Le silence s’amasse comme de l’encre au creux de la main.",
    zh: "风还在吹那些被禁的笛子。寂静如墨，积在摊开的掌心。",
    jp: "風は今も禁じられた笛を吹く。開いた手のひらに静けさが墨のように溜まる。",
  },
  source: {
    collection: "hushvale",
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
          kind: "mill-self",
          amount: 2,
        },
        {
          kind: "draw",
          amount: 4,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

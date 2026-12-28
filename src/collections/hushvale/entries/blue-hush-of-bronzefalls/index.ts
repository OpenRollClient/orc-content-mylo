import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "075",
  name: {
    en: "Blue Hush of Bronzefalls",
    es: "Silencio azul de Salto de Bronce",
    de: "Blaue Stille von Bronzefall",
    fr: "Silence bleu de Saut de Bronze",
    zh: "鸣铜瀑的湛蓝静咒",
    jp: "鳴金滝の蒼き静寂",
  },
  flavor: {
    en: "The waterfall covers a hundred songs. Silence pools like ink in an open palm.",
    es: "La cascada disimula cien canciones. El silencio se encharca como tinta en la palma abierta.",
    de: "Der Wasserfall übertönt hundert Lieder. Wie Tinte sammelt sich Stille in der offenen Hand.",
    fr: "La cascade couvre cent chansons. Le silence s’amasse comme de l’encre au creux de la main.",
    zh: "瀑声掩住百首歌。寂静如墨，积在摊开的掌心。",
    jp: "滝音が百の歌をかき消す。開いた手のひらに静けさが墨のように溜まる。",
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
  cost: 2,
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
          amount: 2,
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

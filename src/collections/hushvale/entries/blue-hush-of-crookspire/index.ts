import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "011",
  name: {
    en: "Blue Hush of Crookspire",
    es: "Silencio azul de Picotorcido",
    de: "Blaue Stille von Krummspitz",
    fr: "Silence bleu de Pic-Courbe",
    zh: "曲峰塔的湛蓝静咒",
    jp: "曲がり峰の蒼き静寂",
  },
  flavor: {
    en: "The tower leans in to listen. Silence pools like ink in an open palm.",
    es: "La torre se inclina para escuchar. El silencio se encharca como tinta en la palma abierta.",
    de: "Der Turm neigt sich, um zu lauschen. Wie Tinte sammelt sich Stille in der offenen Hand.",
    fr: "La tour se penche pour écouter. Le silence s’amasse comme de l’encre au creux de la main.",
    zh: "高塔侧身倾听。寂静如墨，积在摊开的掌心。",
    jp: "塔は耳を澄ませて身を傾ける。開いた手のひらに静けさが墨のように溜まる。",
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
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

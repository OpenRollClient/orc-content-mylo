import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "171",
  name: {
    en: "Blue Hush of Bellrest",
    es: "Silencio azul de Campanadormida",
    de: "Blaue Stille von Glockenruh",
    fr: "Silence bleu de Cloche-Dormante",
    zh: "眠钟寺的湛蓝静咒",
    jp: "眠り鐘の蒼き静寂",
  },
  flavor: {
    en: "The monks buried the clappers in spring. Silence pools like ink in an open palm.",
    es: "Los monjes enterraron los badajos en primavera. El silencio se encharca como tinta en la palma abierta.",
    de: "Im Frühling begruben die Mönche die Klöppel. Wie Tinte sammelt sich Stille in der offenen Hand.",
    fr: "Au printemps, les moines ont enterré les battants des cloches. Le silence s’amasse comme de l’encre au creux de la main.",
    zh: "僧人们在春天埋了钟舌。寂静如墨，积在摊开的掌心。",
    jp: "春、僧たちは鐘の舌を土に埋めた。開いた手のひらに静けさが墨のように溜まる。",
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
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

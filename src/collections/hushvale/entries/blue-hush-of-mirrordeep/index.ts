import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "027",
  name: {
    en: "Blue Hush of Mirrordeep",
    es: "Silencio azul de Lagunahonda",
    de: "Blaue Stille von Spiegelgrund",
    fr: "Silence bleu de Lac-Miroir",
    zh: "镜底潭的湛蓝静咒",
    jp: "鏡ヶ淵の蒼き静寂",
  },
  flavor: {
    en: "The lake still reflects the old bell tower. Silence pools like ink in an open palm.",
    es: "El lago aún refleja el antiguo campanario. El silencio se encharca como tinta en la palma abierta.",
    de: "Im See spiegelt sich noch der alte Glockenturm. Wie Tinte sammelt sich Stille in der offenen Hand.",
    fr: "Le lac reflète encore l’ancien clocher. Le silence s’amasse comme de l’encre au creux de la main.",
    zh: "湖里还映着旧钟楼。寂静如墨，积在摊开的掌心。",
    jp: "湖には今も昔の鐘楼が映る。開いた手のひらに静けさが墨のように溜まる。",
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
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

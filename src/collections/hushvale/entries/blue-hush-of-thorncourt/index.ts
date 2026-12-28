import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "203",
  name: {
    en: "Blue Hush of Thorncourt",
    es: "Silencio azul de Patio de Zarzas",
    de: "Blaue Stille von Dornhof",
    fr: "Silence bleu de Cour-des-Ronces",
    zh: "荆棘庭的湛蓝静咒",
    jp: "茨の庭の蒼き静寂",
  },
  flavor: {
    en: "The judges fine the thrushes every dawn. Silence pools like ink in an open palm.",
    es: "Los jueces multan a los zorzales cada amanecer. El silencio se encharca como tinta en la palma abierta.",
    de: "Jeden Morgen verhängen die Richter Geldstrafen gegen die Drosseln. Wie Tinte sammelt sich Stille in der offenen Hand.",
    fr: "Chaque matin, les juges mettent les grives à l’amende. Le silence s’amasse comme de l’encre au creux de la main.",
    zh: "每天清晨，法官都给画眉鸟开罚单。寂静如墨，积在摊开的掌心。",
    jp: "毎朝、裁判官はツグミに罰金を科す。開いた手のひらに静けさが墨のように溜まる。",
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
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

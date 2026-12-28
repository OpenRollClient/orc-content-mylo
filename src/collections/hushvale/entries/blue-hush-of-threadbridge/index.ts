import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "219",
  name: {
    en: "Blue Hush of Threadbridge",
    es: "Silencio azul de Puente de Hilo",
    de: "Blaue Stille von Fadenbrück",
    fr: "Silence bleu de Pont-de-Fil",
    zh: "一丝桥的湛蓝静咒",
    jp: "糸橋の蒼き静寂",
  },
  flavor: {
    en: "The ropes hum above a mile of mist. Silence pools like ink in an open palm.",
    es: "Las cuerdas zumban sobre un abismo de niebla. El silencio se encharca como tinta en la palma abierta.",
    de: "Über dem Nebelabgrund summen die Seile. Wie Tinte sammelt sich Stille in der offenen Hand.",
    fr: "Les cordes vibrent au-dessus d’un gouffre de brume. Le silence s’amasse comme de l’encre au creux de la main.",
    zh: "绳索在万丈雾海上嗡鸣。寂静如墨，积在摊开的掌心。",
    jp: "深い霧の谷に吊り縄の唸りが響く。開いた手のひらに静けさが墨のように溜まる。",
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
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

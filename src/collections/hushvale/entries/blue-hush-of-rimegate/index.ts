import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "059",
  name: {
    en: "Blue Hush of Rimegate",
    es: "Silencio azul de Puerta de Escarcha",
    de: "Blaue Stille von Reiftor",
    fr: "Silence bleu de Porte-Givre",
    zh: "霜关的湛蓝静咒",
    jp: "霜ヶ関の蒼き静寂",
  },
  flavor: {
    en: "Frost seals the pass before sundown. Silence pools like ink in an open palm.",
    es: "La escarcha sella el paso antes del ocaso. El silencio se encharca como tinta en la palma abierta.",
    de: "Noch vor Sonnenuntergang versiegelt Reif den Pass. Wie Tinte sammelt sich Stille in der offenen Hand.",
    fr: "Le givre scelle le col avant le couchant. Le silence s’amasse comme de l’encre au creux de la main.",
    zh: "天未黑，霜已封关。寂静如墨，积在摊开的掌心。",
    jp: "日暮れを待たず、霜が峠を閉ざす。開いた手のひらに静けさが墨のように溜まる。",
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
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

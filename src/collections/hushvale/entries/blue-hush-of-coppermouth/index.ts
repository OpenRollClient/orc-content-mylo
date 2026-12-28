import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "139",
  name: {
    en: "Blue Hush of Coppermouth",
    es: "Silencio azul de Bocacobre",
    de: "Blaue Stille von Kupferschlund",
    fr: "Silence bleu de Gueule-de-Cuivre",
    zh: "赤铜窟的湛蓝静咒",
    jp: "赤銅洞の蒼き静寂",
  },
  flavor: {
    en: "Miners tap their news through the rock. Silence pools like ink in an open palm.",
    es: "Los mineros se pasan noticias a golpes en la roca. El silencio se encharca como tinta en la palma abierta.",
    de: "Die Bergleute klopfen Nachrichten durchs Gestein. Wie Tinte sammelt sich Stille in der offenen Hand.",
    fr: "Les mineurs transmettent les nouvelles en frappant la roche. Le silence s’amasse comme de l’encre au creux de la main.",
    zh: "矿工敲着岩壁传消息。寂静如墨，积在摊开的掌心。",
    jp: "鉱夫は岩を叩いて便りを送る。開いた手のひらに静けさが墨のように溜まる。",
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
  cost: 3,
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
          amount: 2,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

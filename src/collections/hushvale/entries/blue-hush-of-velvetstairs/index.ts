import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "043",
  name: {
    en: "Blue Hush of Velvetstairs",
    es: "Silencio azul de Gradas de Terciopelo",
    de: "Blaue Stille von Samtstiege",
    fr: "Silence bleu de Marches de Velours",
    zh: "绒阶巷的湛蓝静咒",
    jp: "ビロード坂の蒼き静寂",
  },
  flavor: {
    en: "Even the steps wear slippers here. Silence pools like ink in an open palm.",
    es: "Aquí hasta los peldaños llevan pantuflas. El silencio se encharca como tinta en la palma abierta.",
    de: "Hier tragen selbst die Stufen Pantoffeln. Wie Tinte sammelt sich Stille in der offenen Hand.",
    fr: "Ici, même les marches portent des chaussons. Le silence s’amasse comme de l’encre au creux de la main.",
    zh: "这里连台阶都穿着软底鞋。寂静如墨，积在摊开的掌心。",
    jp: "ここでは石段まで上履きを履く。開いた手のひらに静けさが墨のように溜まる。",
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
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "107",
  name: {
    en: "Blue Hush of Ravenseam",
    es: "Silencio azul de Costura del Cuervo",
    de: "Blaue Stille von Rabensaum",
    fr: "Silence bleu de Fil-de-Corbeau",
    zh: "鸦羽坊的湛蓝静咒",
    jp: "烏縫町の蒼き静寂",
  },
  flavor: {
    en: "The tailors sew tunes into coat linings. Silence pools like ink in an open palm.",
    es: "Los sastres cosen melodías en los forros de los abrigos. El silencio se encharca como tinta en la palma abierta.",
    de: "Die Schneider nähen Melodien ins Mantelfutter. Wie Tinte sammelt sich Stille in der offenen Hand.",
    fr: "Les tailleurs cousent des airs dans les doublures des manteaux. Le silence s’amasse comme de l’encre au creux de la main.",
    zh: "裁缝把曲调缝进大衣的里子。寂静如墨，积在摊开的掌心。",
    jp: "仕立屋は外套の裏地に旋律を縫い込む。開いた手のひらに静けさが墨のように溜まる。",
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
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

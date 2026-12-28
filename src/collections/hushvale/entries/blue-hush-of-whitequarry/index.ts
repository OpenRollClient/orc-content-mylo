import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "187",
  name: {
    en: "Blue Hush of Whitequarry",
    es: "Silencio azul de Canterablanca",
    de: "Blaue Stille von Weißbruch",
    fr: "Silence bleu de Taille-Blanche",
    zh: "白石场的湛蓝静咒",
    jp: "白石切場の蒼き静寂",
  },
  flavor: {
    en: "Chisel marks record the first ban on music. Silence pools like ink in an open palm.",
    es: "Las marcas del cincel recuerdan la primera prohibición de la música. El silencio se encharca como tinta en la palma abierta.",
    de: "Im Stein steht noch das erste Musikverbot. Wie Tinte sammelt sich Stille in der offenen Hand.",
    fr: "Le premier édit contre la musique reste gravé dans la pierre. Le silence s’amasse comme de l’encre au creux de la main.",
    zh: "第一道禁乐令还刻在石上。寂静如墨，积在摊开的掌心。",
    jp: "最初の音楽禁止令が今も岩に刻まれている。開いた手のひらに静けさが墨のように溜まる。",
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
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "235",
  name: {
    en: "Blue Hush of Sixflues",
    es: "Silencio azul de Seis Chimeneas",
    de: "Blaue Stille von Sechsschlot",
    fr: "Silence bleu de Six-Cheminées",
    zh: "六烟坊的湛蓝静咒",
    jp: "六つ煙の蒼き静寂",
  },
  flavor: {
    en: "Six columns of smoke announce the curfew. Silence pools like ink in an open palm.",
    es: "Seis columnas de humo anuncian el toque de queda. El silencio se encharca como tinta en la palma abierta.",
    de: "Sechs Rauchsäulen verkünden die Ausgangssperre. Wie Tinte sammelt sich Stille in der offenen Hand.",
    fr: "Six colonnes de fumée annoncent le couvre-feu. Le silence s’amasse comme de l’encre au creux de la main.",
    zh: "六道炊烟宣告宵禁。寂静如墨，积在摊开的掌心。",
    jp: "六筋の煙が夜間外出禁止を告げる。開いた手のひらに静けさが墨のように溜まる。",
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
          kind: "draw",
          amount: 3,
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
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

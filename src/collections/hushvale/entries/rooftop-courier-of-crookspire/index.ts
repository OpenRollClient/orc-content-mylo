import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "008",
  name: {
    en: "Rooftop Courier of Crookspire",
    es: "Mensajera acróbata de Picotorcido",
    de: "Dachbotin von Krummspitz",
    fr: "Messagère des toits de Pic-Courbe",
    zh: "曲峰塔的飞檐信使",
    jp: "曲がり峰の屋根伝いの飛脚",
  },
  flavor: {
    en: "The tower leans in to listen. Her letters smell of soot and pine.",
    es: "La torre se inclina para escuchar. Sus cartas huelen a hollín y a pino.",
    de: "Der Turm neigt sich, um zu lauschen. Ihre Briefe duften nach Ruß und Kiefernholz.",
    fr: "La tour se penche pour écouter. Ses lettres sentent la suie et le pin.",
    zh: "高塔侧身倾听。她的信有烟灰和松木的气味。",
    jp: "塔は耳を澄ませて身を傾ける。彼女の手紙は煤と松の匂いがする。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: [],
  force: 4,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["generate-resource", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-if-alone",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;

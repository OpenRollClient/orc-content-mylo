import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "168",
  name: {
    en: "Rooftop Courier of Bellrest",
    es: "Mensajera acróbata de Campanadormida",
    de: "Dachbotin von Glockenruh",
    fr: "Messagère des toits de Cloche-Dormante",
    zh: "眠钟寺的飞檐信使",
    jp: "眠り鐘の屋根伝いの飛脚",
  },
  flavor: {
    en: "The monks buried the clappers in spring. Her letters smell of soot and pine.",
    es: "Los monjes enterraron los badajos en primavera. Sus cartas huelen a hollín y a pino.",
    de: "Im Frühling begruben die Mönche die Klöppel. Ihre Briefe duften nach Ruß und Kiefernholz.",
    fr: "Au printemps, les moines ont enterré les battants des cloches. Ses lettres sentent la suie et le pin.",
    zh: "僧人们在春天埋了钟舌。她的信有烟灰和松木的气味。",
    jp: "春、僧たちは鐘の舌を土に埋めた。彼女の手紙は煤と松の匂いがする。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
  printedKeywords: [],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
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

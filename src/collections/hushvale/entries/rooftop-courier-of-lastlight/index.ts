import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "088",
  name: {
    en: "Rooftop Courier of Lastlight",
    es: "Mensajera acróbata de Luz Postrera",
    de: "Dachbotin von Spätlicht",
    fr: "Messagère des toits de Clairsoir",
    zh: "余照台的飞檐信使",
    jp: "残照台の屋根伝いの飛脚",
  },
  flavor: {
    en: "The last sun lingers on a single roof. Her letters smell of soot and pine.",
    es: "El último rayo se demora en un solo tejado. Sus cartas huelen a hollín y a pino.",
    de: "Ein letzter Sonnenstrahl verweilt auf einem einzigen Dach. Ihre Briefe duften nach Ruß und Kiefernholz.",
    fr: "Le dernier rayon s’attarde sur un seul toit. Ses lettres sentent la suie et le pin.",
    zh: "夕阳只留恋一处屋顶。她的信有烟灰和松木的气味。",
    jp: "夕日は一軒の屋根にだけ残る。彼女の手紙は煤と松の匂いがする。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
  printedKeywords: [],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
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
          amount: 2,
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

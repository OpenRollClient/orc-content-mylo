import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "200",
  name: {
    en: "Rooftop Courier of Thorncourt",
    es: "Mensajera acróbata de Patio de Zarzas",
    de: "Dachbotin von Dornhof",
    fr: "Messagère des toits de Cour-des-Ronces",
    zh: "荆棘庭的飞檐信使",
    jp: "茨の庭の屋根伝いの飛脚",
  },
  flavor: {
    en: "The judges fine the thrushes every dawn. Her letters smell of soot and pine.",
    es: "Los jueces multan a los zorzales cada amanecer. Sus cartas huelen a hollín y a pino.",
    de: "Jeden Morgen verhängen die Richter Geldstrafen gegen die Drosseln. Ihre Briefe duften nach Ruß und Kiefernholz.",
    fr: "Chaque matin, les juges mettent les grives à l’amende. Ses lettres sentent la suie et le pin.",
    zh: "每天清晨，法官都给画眉鸟开罚单。她的信有烟灰和松木的气味。",
    jp: "毎朝、裁判官はツグミに罰金を科す。彼女の手紙は煤と松の匂いがする。",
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
          kind: "draw",
          amount: 1,
          fromZones: "castle",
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
  abilityFamilies: ["draw", "modify-force"],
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

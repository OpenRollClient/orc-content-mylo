import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "024",
  name: {
    en: "Rooftop Courier of Mirrordeep",
    es: "Mensajera acróbata de Lagunahonda",
    de: "Dachbotin von Spiegelgrund",
    fr: "Messagère des toits de Lac-Miroir",
    zh: "镜底潭的飞檐信使",
    jp: "鏡ヶ淵の屋根伝いの飛脚",
  },
  flavor: {
    en: "The lake still reflects the old bell tower. Her letters smell of soot and pine.",
    es: "El lago aún refleja el antiguo campanario. Sus cartas huelen a hollín y a pino.",
    de: "Im See spiegelt sich noch der alte Glockenturm. Ihre Briefe duften nach Ruß und Kiefernholz.",
    fr: "Le lac reflète encore l’ancien clocher. Ses lettres sentent la suie et le pin.",
    zh: "湖里还映着旧钟楼。她的信有烟灰和松木的气味。",
    jp: "湖には今も昔の鐘楼が映る。彼女の手紙は煤と松の匂いがする。",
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
          kind: "mill-opponent",
          amount: 1,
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
  abilityFamilies: ["damage-or-reflection", "modify-force"],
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

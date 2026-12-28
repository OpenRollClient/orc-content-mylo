import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "072",
  name: {
    en: "Rooftop Courier of Bronzefalls",
    es: "Mensajera acróbata de Salto de Bronce",
    de: "Dachbotin von Bronzefall",
    fr: "Messagère des toits de Saut de Bronze",
    zh: "鸣铜瀑的飞檐信使",
    jp: "鳴金滝の屋根伝いの飛脚",
  },
  flavor: {
    en: "The waterfall covers a hundred songs. Her letters smell of soot and pine.",
    es: "La cascada disimula cien canciones. Sus cartas huelen a hollín y a pino.",
    de: "Der Wasserfall übertönt hundert Lieder. Ihre Briefe duften nach Ruß und Kiefernholz.",
    fr: "La cascade couvre cent chansons. Ses lettres sentent la suie et le pin.",
    zh: "瀑声掩住百首歌。她的信有烟灰和松木的气味。",
    jp: "滝音が百の歌をかき消す。彼女の手紙は煤と松の匂いがする。",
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
          amount: 1,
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

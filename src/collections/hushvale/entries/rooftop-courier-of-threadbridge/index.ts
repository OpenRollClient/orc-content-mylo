import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "216",
  name: {
    en: "Rooftop Courier of Threadbridge",
    es: "Mensajera acróbata de Puente de Hilo",
    de: "Dachbotin von Fadenbrück",
    fr: "Messagère des toits de Pont-de-Fil",
    zh: "一丝桥的飞檐信使",
    jp: "糸橋の屋根伝いの飛脚",
  },
  flavor: {
    en: "The ropes hum above a mile of mist. Her letters smell of soot and pine.",
    es: "Las cuerdas zumban sobre un abismo de niebla. Sus cartas huelen a hollín y a pino.",
    de: "Über dem Nebelabgrund summen die Seile. Ihre Briefe duften nach Ruß und Kiefernholz.",
    fr: "Les cordes vibrent au-dessus d’un gouffre de brume. Ses lettres sentent la suie et le pin.",
    zh: "绳索在万丈雾海上嗡鸣。她的信有烟灰和松木的气味。",
    jp: "深い霧の谷に吊り縄の唸りが響く。彼女の手紙は煤と松の匂いがする。",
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
          restrictedKindFlags: ["Weapon"],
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

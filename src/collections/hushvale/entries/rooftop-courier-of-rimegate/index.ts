import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "056",
  name: {
    en: "Rooftop Courier of Rimegate",
    es: "Mensajera acróbata de Puerta de Escarcha",
    de: "Dachbotin von Reiftor",
    fr: "Messagère des toits de Porte-Givre",
    zh: "霜关的飞檐信使",
    jp: "霜ヶ関の屋根伝いの飛脚",
  },
  flavor: {
    en: "Frost seals the pass before sundown. Her letters smell of soot and pine.",
    es: "La escarcha sella el paso antes del ocaso. Sus cartas huelen a hollín y a pino.",
    de: "Noch vor Sonnenuntergang versiegelt Reif den Pass. Ihre Briefe duften nach Ruß und Kiefernholz.",
    fr: "Le givre scelle le col avant le couchant. Ses lettres sentent la suie et le pin.",
    zh: "天未黑，霜已封关。她的信有烟灰和松木的气味。",
    jp: "日暮れを待たず、霜が峠を閉ざす。彼女の手紙は煤と松の匂いがする。",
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

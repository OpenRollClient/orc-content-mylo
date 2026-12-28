import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "136",
  name: {
    en: "Rooftop Courier of Coppermouth",
    es: "Mensajera acróbata de Bocacobre",
    de: "Dachbotin von Kupferschlund",
    fr: "Messagère des toits de Gueule-de-Cuivre",
    zh: "赤铜窟的飞檐信使",
    jp: "赤銅洞の屋根伝いの飛脚",
  },
  flavor: {
    en: "Miners tap their news through the rock. Her letters smell of soot and pine.",
    es: "Los mineros se pasan noticias a golpes en la roca. Sus cartas huelen a hollín y a pino.",
    de: "Die Bergleute klopfen Nachrichten durchs Gestein. Ihre Briefe duften nach Ruß und Kiefernholz.",
    fr: "Les mineurs transmettent les nouvelles en frappant la roche. Ses lettres sentent la suie et le pin.",
    zh: "矿工敲着岩壁传消息。她的信有烟灰和松木的气味。",
    jp: "鉱夫は岩を叩いて便りを送る。彼女の手紙は煤と松の匂いがする。",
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

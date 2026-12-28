import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "184",
  name: {
    en: "Rooftop Courier of Whitequarry",
    es: "Mensajera acróbata de Canterablanca",
    de: "Dachbotin von Weißbruch",
    fr: "Messagère des toits de Taille-Blanche",
    zh: "白石场的飞檐信使",
    jp: "白石切場の屋根伝いの飛脚",
  },
  flavor: {
    en: "Chisel marks record the first ban on music. Her letters smell of soot and pine.",
    es: "Las marcas del cincel recuerdan la primera prohibición de la música. Sus cartas huelen a hollín y a pino.",
    de: "Im Stein steht noch das erste Musikverbot. Ihre Briefe duften nach Ruß und Kiefernholz.",
    fr: "Le premier édit contre la musique reste gravé dans la pierre. Ses lettres sentent la suie et le pin.",
    zh: "第一道禁乐令还刻在石上。她的信有烟灰和松木的气味。",
    jp: "最初の音楽禁止令が今も岩に刻まれている。彼女の手紙は煤と松の匂いがする。",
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

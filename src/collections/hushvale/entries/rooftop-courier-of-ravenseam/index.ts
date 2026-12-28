import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "104",
  name: {
    en: "Rooftop Courier of Ravenseam",
    es: "Mensajera acróbata de Costura del Cuervo",
    de: "Dachbotin von Rabensaum",
    fr: "Messagère des toits de Fil-de-Corbeau",
    zh: "鸦羽坊的飞檐信使",
    jp: "烏縫町の屋根伝いの飛脚",
  },
  flavor: {
    en: "The tailors sew tunes into coat linings. Her letters smell of soot and pine.",
    es: "Los sastres cosen melodías en los forros de los abrigos. Sus cartas huelen a hollín y a pino.",
    de: "Die Schneider nähen Melodien ins Mantelfutter. Ihre Briefe duften nach Ruß und Kiefernholz.",
    fr: "Les tailleurs cousent des airs dans les doublures des manteaux. Ses lettres sentent la suie et le pin.",
    zh: "裁缝把曲调缝进大衣的里子。她的信有烟灰和松木的气味。",
    jp: "仕立屋は外套の裏地に旋律を縫い込む。彼女の手紙は煤と松の匂いがする。",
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

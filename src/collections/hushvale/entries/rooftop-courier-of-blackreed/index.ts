import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "120",
  name: {
    en: "Rooftop Courier of Blackreed",
    es: "Mensajera acróbata de Junconegro",
    de: "Dachbotin von Schwarzried",
    fr: "Messagère des toits de Roseau-Noir",
    zh: "墨苇滩的飞檐信使",
    jp: "黒葦原の屋根伝いの飛脚",
  },
  flavor: {
    en: "The wind still plays the outlawed flutes. Her letters smell of soot and pine.",
    es: "El viento aún toca las flautas prohibidas. Sus cartas huelen a hollín y a pino.",
    de: "Der Wind spielt noch immer die verbotenen Flöten. Ihre Briefe duften nach Ruß und Kiefernholz.",
    fr: "Le vent joue encore des flûtes interdites. Ses lettres sentent la suie et le pin.",
    zh: "风还在吹那些被禁的笛子。她的信有烟灰和松木的气味。",
    jp: "風は今も禁じられた笛を吹く。彼女の手紙は煤と松の匂いがする。",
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
          amount: 2,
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

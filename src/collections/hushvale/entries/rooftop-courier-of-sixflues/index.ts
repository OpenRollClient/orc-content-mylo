import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "232",
  name: {
    en: "Rooftop Courier of Sixflues",
    es: "Mensajera acróbata de Seis Chimeneas",
    de: "Dachbotin von Sechsschlot",
    fr: "Messagère des toits de Six-Cheminées",
    zh: "六烟坊的飞檐信使",
    jp: "六つ煙の屋根伝いの飛脚",
  },
  flavor: {
    en: "Six columns of smoke announce the curfew. Her letters smell of soot and pine.",
    es: "Seis columnas de humo anuncian el toque de queda. Sus cartas huelen a hollín y a pino.",
    de: "Sechs Rauchsäulen verkünden die Ausgangssperre. Ihre Briefe duften nach Ruß und Kiefernholz.",
    fr: "Six colonnes de fumée annoncent le couvre-feu. Ses lettres sentent la suie et le pin.",
    zh: "六道炊烟宣告宵禁。她的信有烟灰和松木的气味。",
    jp: "六筋の煙が夜間外出禁止を告げる。彼女の手紙は煤と松の匂いがする。",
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

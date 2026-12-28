import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "152",
  name: {
    en: "Rooftop Courier of Foxwalk",
    es: "Mensajera acróbata de Senda del Zorro",
    de: "Dachbotin von Fuchssteg",
    fr: "Messagère des toits de Passe-Renard",
    zh: "狐栈道的飞檐信使",
    jp: "狐の渡りの屋根伝いの飛脚",
  },
  flavor: {
    en: "One loose plank betrays every footstep. Her letters smell of soot and pine.",
    es: "Una tabla suelta delata cada paso. Sus cartas huelen a hollín y a pino.",
    de: "Eine lose Planke verrät jeden Schritt. Ihre Briefe duften nach Ruß und Kiefernholz.",
    fr: "Une planche mal fixée trahit chaque pas. Ses lettres sentent la suie et le pin.",
    zh: "一块松动的木板让每一步都无所遁形。她的信有烟灰和松木的气味。",
    jp: "緩んだ板が一歩ごとに鳴る。彼女の手紙は煤と松の匂いがする。",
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

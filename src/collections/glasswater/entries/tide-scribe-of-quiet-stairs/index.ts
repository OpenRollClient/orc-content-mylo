import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "085",
  name: {
    en: "Tide Scribe of Quiet Stairs",
    es: "Escriba de mareas de Gradas Mudas",
    de: "Gezeitenschreiber von Stillstiege",
    fr: "Scribe des marées de Marche-Muette",
    zh: "静阶的记潮师",
    jp: "静寂の階の潮の書記",
  },
  flavor: {
    en: "The last step leads into the sky. The ink dries only at sea.",
    es: "El último peldaño da al cielo. La tinta solo se seca en alta mar.",
    de: "Die letzte Stufe führt in den Himmel. Die Tinte trocknet nur auf See.",
    fr: "La dernière marche débouche sur le ciel. L’encre ne sèche qu’en mer.",
    zh: "最后一级台阶通往天空。墨迹只在海上才会干。",
    jp: "最後の一段は空へ続く。墨が乾くのは海の上だけだ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 3,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "086",
  name: {
    en: "Rescue Otter of Quiet Stairs",
    es: "Nutria de rescate de Gradas Mudas",
    de: "Rettungsotter von Stillstiege",
    fr: "Loutre de sauvetage de Marche-Muette",
    zh: "静阶的救援水獭",
    jp: "静寂の階の救助カワウソ",
  },
  flavor: {
    en: "The last step leads into the sky. Small teeth hold the lifeline fast.",
    es: "El último peldaño da al cielo. Dientes pequeños sujetan la cuerda de rescate.",
    de: "Die letzte Stufe führt in den Himmel. Kleine Zähne halten die Rettungsleine fest.",
    fr: "La dernière marche débouche sur le ciel. De petites dents agrippent la corde de secours.",
    zh: "最后一级台阶通往天空。小小的牙齿紧咬救生绳。",
    jp: "最後の一段は空へ続く。小さな歯が命綱を離さない。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

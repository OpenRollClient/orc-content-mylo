import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "070",
  name: {
    en: "Rescue Otter of Tideglass",
    es: "Nutria de rescate de Mareavidrio",
    de: "Rettungsotter von Flutglas",
    fr: "Loutre de sauvetage de Verremarée",
    zh: "潮镜台的救援水獭",
    jp: "潮鏡台の救助カワウソ",
  },
  flavor: {
    en: "Each tide uncovers another mirror. Small teeth hold the lifeline fast.",
    es: "Cada marea descubre otro espejo. Dientes pequeños sujetan la cuerda de rescate.",
    de: "Jede Flut legt einen weiteren Spiegel frei. Kleine Zähne halten die Rettungsleine fest.",
    fr: "Chaque marée découvre un autre miroir. De petites dents agrippent la corde de secours.",
    zh: "每次潮来，又有一面镜子显露。小小的牙齿紧咬救生绳。",
    jp: "潮が動くたび、また一枚の鏡が現れる。小さな歯が命綱を離さない。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

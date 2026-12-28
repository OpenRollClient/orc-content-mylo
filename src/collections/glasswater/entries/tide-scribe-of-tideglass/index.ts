import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "069",
  name: {
    en: "Tide Scribe of Tideglass",
    es: "Escriba de mareas de Mareavidrio",
    de: "Gezeitenschreiber von Flutglas",
    fr: "Scribe des marées de Verremarée",
    zh: "潮镜台的记潮师",
    jp: "潮鏡台の潮の書記",
  },
  flavor: {
    en: "Each tide uncovers another mirror. The ink dries only at sea.",
    es: "Cada marea descubre otro espejo. La tinta solo se seca en alta mar.",
    de: "Jede Flut legt einen weiteren Spiegel frei. Die Tinte trocknet nur auf See.",
    fr: "Chaque marée découvre un autre miroir. L’encre ne sèche qu’en mer.",
    zh: "每次潮来，又有一面镜子显露。墨迹只在海上才会干。",
    jp: "潮が動くたび、また一枚の鏡が現れる。墨が乾くのは海の上だけだ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

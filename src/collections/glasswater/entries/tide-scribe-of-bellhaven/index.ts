import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "005",
  name: {
    en: "Tide Scribe of Bellhaven",
    es: "Escriba de mareas de Puertocampana",
    de: "Gezeitenschreiber von Glockenhafen",
    fr: "Scribe des marées de Port-Carillon",
    zh: "鸣钟港的记潮师",
    jp: "鐘鳴り港の潮の書記",
  },
  flavor: {
    en: "Sunken bells toll at dawn. The ink dries only at sea.",
    es: "Las campanas sumergidas tañen al alba. La tinta solo se seca en alta mar.",
    de: "Versunkene Glocken läuten im Morgengrauen. Die Tinte trocknet nur auf See.",
    fr: "Les cloches englouties sonnent à l’aube. L’encre ne sèche qu’en mer.",
    zh: "沉钟在黎明敲响。墨迹只在海上才会干。",
    jp: "沈んだ鐘が夜明けを告げる。墨が乾くのは海の上だけだ。",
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

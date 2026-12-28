import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "008",
  name: {
    en: "Star Mapper of Bellhaven",
    es: "Cartógrafa estelar de Puertocampana",
    de: "Sternenkartografin von Glockenhafen",
    fr: "Cartographe céleste de Port-Carillon",
    zh: "鸣钟港的星图师",
    jp: "鐘鳴り港の星図描き",
  },
  flavor: {
    en: "Sunken bells toll at dawn. The stars below are older.",
    es: "Las campanas sumergidas tañen al alba. Las estrellas de abajo son más antiguas.",
    de: "Versunkene Glocken läuten im Morgengrauen. Die Sterne in der Tiefe sind älter.",
    fr: "Les cloches englouties sonnent à l’aube. Les étoiles d’en bas sont plus anciennes.",
    zh: "沉钟在黎明敲响。水下的星辰更为古老。",
    jp: "沈んだ鐘が夜明けを告げる。水底の星のほうが古い。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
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
          amount: 1,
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

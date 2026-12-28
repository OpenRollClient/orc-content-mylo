import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "011",
  name: {
    en: "Borrowed Breath of Bellhaven",
    es: "Aliento prestado de Puertocampana",
    de: "Geborgter Atem von Glockenhafen",
    fr: "Souffle emprunté de Port-Carillon",
    zh: "鸣钟港的借息术",
    jp: "鐘鳴り港の借りた息",
  },
  flavor: {
    en: "Sunken bells toll at dawn. Two hearts share one breath.",
    es: "Las campanas sumergidas tañen al alba. Dos corazones comparten un aliento.",
    de: "Versunkene Glocken läuten im Morgengrauen. Zwei Herzen teilen einen Atemzug.",
    fr: "Les cloches englouties sonnent à l’aube. Deux cœurs partagent un souffle.",
    zh: "沉钟在黎明敲响。两颗心共用一口气。",
    jp: "沈んだ鐘が夜明けを告げる。二つの心臓が一息を分け合う。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 1,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

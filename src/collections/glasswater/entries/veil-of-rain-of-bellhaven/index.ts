import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "013",
  name: {
    en: "Veil of Rain of Bellhaven",
    es: "Velo de lluvia de Puertocampana",
    de: "Regenschleier von Glockenhafen",
    fr: "Voile de pluie de Port-Carillon",
    zh: "鸣钟港的雨幕术",
    jp: "鐘鳴り港の雨の帳",
  },
  flavor: {
    en: "Sunken bells toll at dawn. Raindrops blur the border between worlds.",
    es: "Las campanas sumergidas tañen al alba. La lluvia desdibuja la frontera entre mundos.",
    de: "Versunkene Glocken läuten im Morgengrauen. Regen verwischt die Grenze zwischen den Welten.",
    fr: "Les cloches englouties sonnent à l’aube. La pluie brouille la frontière entre les mondes.",
    zh: "沉钟在黎明敲响。雨滴模糊了两界的边界。",
    jp: "沈んだ鐘が夜明けを告げる。雨粒が世界の境をぼかす。",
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
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

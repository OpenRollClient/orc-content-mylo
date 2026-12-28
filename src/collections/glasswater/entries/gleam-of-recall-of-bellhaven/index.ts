import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "012",
  name: {
    en: "Gleam of Recall of Bellhaven",
    es: "Destello del recuerdo de Puertocampana",
    de: "Erinnerungsschimmer von Glockenhafen",
    fr: "Lueur du souvenir de Port-Carillon",
    zh: "鸣钟港的忆光术",
    jp: "鐘鳴り港の追憶のきらめき",
  },
  flavor: {
    en: "Sunken bells toll at dawn. An old kitchen fills with sunlight.",
    es: "Las campanas sumergidas tañen al alba. Una cocina de antaño se llena de sol.",
    de: "Versunkene Glocken läuten im Morgengrauen. Sonnenlicht flutet eine Küche aus Kindertagen.",
    fr: "Les cloches englouties sonnent à l’aube. Le soleil envahit une cuisine d’autrefois.",
    zh: "沉钟在黎明敲响。阳光洒满了记忆里的厨房。",
    jp: "沈んだ鐘が夜明けを告げる。懐かしい台所に日が差す。",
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
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

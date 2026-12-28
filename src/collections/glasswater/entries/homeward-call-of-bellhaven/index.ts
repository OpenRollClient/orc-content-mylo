import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "014",
  name: {
    en: "Homeward Call of Bellhaven",
    es: "Llamado del hogar de Puertocampana",
    de: "Heimatruf von Glockenhafen",
    fr: "Appel du foyer de Port-Carillon",
    zh: "鸣钟港的归家咒",
    jp: "鐘鳴り港の帰郷の呼び声",
  },
  flavor: {
    en: "Sunken bells toll at dawn. A familiar whistle crosses the water.",
    es: "Las campanas sumergidas tañen al alba. Un silbido familiar cruza el agua.",
    de: "Versunkene Glocken läuten im Morgengrauen. Ein vertrauter Pfiff klingt übers Wasser.",
    fr: "Les cloches englouties sonnent à l’aube. Un sifflement familier traverse les eaux.",
    zh: "沉钟在黎明敲响。熟悉的口哨声掠过水面。",
    jp: "沈んだ鐘が夜明けを告げる。懐かしい口笛が水面を渡る。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "royal",
  kind: "talisman",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 2,
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 4,
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

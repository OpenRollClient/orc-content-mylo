import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "015",
  name: {
    en: "Glass Harpoon of Bellhaven",
    es: "Arpón de cristal de Puertocampana",
    de: "Glasharpune von Glockenhafen",
    fr: "Harpon de verre de Port-Carillon",
    zh: "鸣钟港的琉璃鱼叉",
    jp: "鐘鳴り港の硝子の銛",
  },
  flavor: {
    en: "Sunken bells toll at dawn. Its point catches the moon.",
    es: "Las campanas sumergidas tañen al alba. Su punta atrapa la luna.",
    de: "Versunkene Glocken läuten im Morgengrauen. Die Spitze fängt den Mond ein.",
    fr: "Les cloches englouties sonnent à l’aube. Sa pointe accroche la lune.",
    zh: "沉钟在黎明敲响。叉尖挑起一轮月。",
    jp: "沈んだ鐘が夜明けを告げる。刃先が月を捉える。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "weapon",
  cost: 2,
  behavior: [
    {
      trigger: "bearer-attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-bearer-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "weapon-attachment"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;

import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "004",
  name: {
    en: "Deep Diver of Bellhaven",
    es: "Buzo del abismo de Puertocampana",
    de: "Tiefentaucher von Glockenhafen",
    fr: "Plongeur des abysses de Port-Carillon",
    zh: "鸣钟港的深潜者",
    jp: "鐘鳴り港の深淵の潜り手",
  },
  flavor: {
    en: "Sunken bells toll at dawn. A single tug means home.",
    es: "Las campanas sumergidas tañen al alba. Un tirón significa volver a casa.",
    de: "Versunkene Glocken läuten im Morgengrauen. Ein Ruck heißt Heimkehr.",
    fr: "Les cloches englouties sonnent à l’aube. Une secousse signifie le retour.",
    zh: "沉钟在黎明敲响。拉一下绳子，就是回家。",
    jp: "沈んだ鐘が夜明けを告げる。綱を一度引けば帰還の合図だ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "attack",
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
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-with-weapon",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;

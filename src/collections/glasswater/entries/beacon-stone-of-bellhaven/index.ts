import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "016",
  name: {
    en: "Beacon Stone of Bellhaven",
    es: "Piedra guía de Puertocampana",
    de: "Leuchtstein von Glockenhafen",
    fr: "Pierre-balise de Port-Carillon",
    zh: "鸣钟港的引航石",
    jp: "鐘鳴り港の導きの石",
  },
  flavor: {
    en: "Sunken bells toll at dawn. Its glow pulses like a heartbeat.",
    es: "Las campanas sumergidas tañen al alba. Su luz late como un corazón.",
    de: "Versunkene Glocken läuten im Morgengrauen. Sein Licht pulsiert wie ein Herz.",
    fr: "Les cloches englouties sonnent à l’aube. Sa lumière bat comme un cœur.",
    zh: "沉钟在黎明敲响。微光如心跳般明灭。",
    jp: "沈んだ鐘が夜明けを告げる。その光は鼓動のように脈打つ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "totem",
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

import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "006",
  name: {
    en: "Rescue Otter of Bellhaven",
    es: "Nutria de rescate de Puertocampana",
    de: "Rettungsotter von Glockenhafen",
    fr: "Loutre de sauvetage de Port-Carillon",
    zh: "鸣钟港的救援水獭",
    jp: "鐘鳴り港の救助カワウソ",
  },
  flavor: {
    en: "Sunken bells toll at dawn. Small teeth hold the lifeline fast.",
    es: "Las campanas sumergidas tañen al alba. Dientes pequeños sujetan la cuerda de rescate.",
    de: "Versunkene Glocken läuten im Morgengrauen. Kleine Zähne halten die Rettungsleine fest.",
    fr: "Les cloches englouties sonnent à l’aube. De petites dents agrippent la corde de secours.",
    zh: "沉钟在黎明敲响。小小的牙齿紧咬救生绳。",
    jp: "沈んだ鐘が夜明けを告げる。小さな歯が命綱を離さない。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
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
  abilityFamilies: ["draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockMultiple"],
  },
} satisfies IMythosOriginalEntry;

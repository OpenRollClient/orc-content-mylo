import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "003",
  name: {
    en: "Rooftop Ferrywoman of Bellhaven",
    es: "Barquera de los tejados de Puertocampana",
    de: "Dachfährfrau von Glockenhafen",
    fr: "Passeuse des toits de Port-Carillon",
    zh: "鸣钟港的屋脊渡娘",
    jp: "鐘鳴り港の屋根伝いの渡し守",
  },
  flavor: {
    en: "Sunken bells toll at dawn. Chimneys serve as mooring posts.",
    es: "Las campanas sumergidas tañen al alba. Las chimeneas sirven de amarras.",
    de: "Versunkene Glocken läuten im Morgengrauen. Schornsteine dienen als Poller.",
    fr: "Les cloches englouties sonnent à l’aube. Les cheminées servent de bornes d’amarrage.",
    zh: "沉钟在黎明敲响。烟囱成了系船桩。",
    jp: "沈んだ鐘が夜明けを告げる。煙突に舟をつなぐ。",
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
  cost: 1,
  behavior: [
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
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

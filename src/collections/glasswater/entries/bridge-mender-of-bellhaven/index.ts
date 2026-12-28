import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "010",
  name: {
    en: "Bridge Mender of Bellhaven",
    es: "Reparador de puentes de Puertocampana",
    de: "Brückenbauer von Glockenhafen",
    fr: "Raccommodeur de ponts de Port-Carillon",
    zh: "鸣钟港的修桥匠",
    jp: "鐘鳴り港の橋直し",
  },
  flavor: {
    en: "Sunken bells toll at dawn. Even a single plank can reunite families.",
    es: "Las campanas sumergidas tañen al alba. Basta un tablón para reunir a una familia.",
    de: "Versunkene Glocken läuten im Morgengrauen. Ein Brett kann Familien wieder vereinen.",
    fr: "Les cloches englouties sonnent à l’aube. Une planche suffit parfois à réunir une famille.",
    zh: "沉钟在黎明敲响。一块木板也能让家人团聚。",
    jp: "沈んだ鐘が夜明けを告げる。板一枚で家族が再会することもある。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 3,
  rarity: "royal",
  kind: "ally",
  cost: 4,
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
  abilityFamilies: ["draw", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        lineage: "faerie",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;

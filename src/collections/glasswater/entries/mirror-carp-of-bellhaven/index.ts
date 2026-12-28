import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "009",
  name: {
    en: "Mirror Carp of Bellhaven",
    es: "Carpa de espejo de Puertocampana",
    de: "Spiegelkarpfen von Glockenhafen",
    fr: "Carpe miroir de Port-Carillon",
    zh: "鸣钟港的镜鲤",
    jp: "鐘鳴り港の鏡鯉",
  },
  flavor: {
    en: "Sunken bells toll at dawn. Each scale holds a different face.",
    es: "Las campanas sumergidas tañen al alba. Cada escama guarda un rostro distinto.",
    de: "Versunkene Glocken läuten im Morgengrauen. Jede Schuppe birgt ein anderes Gesicht.",
    fr: "Les cloches englouties sonnent à l’aube. Chaque écaille abrite un visage différent.",
    zh: "沉钟在黎明敲响。每片鳞都藏着不同的面孔。",
    jp: "沈んだ鐘が夜明けを告げる。鱗ごとに違う顔が映る。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: ["Unblockable"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;

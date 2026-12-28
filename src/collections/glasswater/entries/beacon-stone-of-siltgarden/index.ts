import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "160",
  name: {
    en: "Beacon Stone of Siltgarden",
    es: "Piedra guía de Jardín del Limo",
    de: "Leuchtstein von Schlickgarten",
    fr: "Pierre-balise de Jardin de Vase",
    zh: "淤泥园的引航石",
    jp: "泥の庭の導きの石",
  },
  flavor: {
    en: "White lilies mark the buried streets. Its glow pulses like a heartbeat.",
    es: "Los lirios blancos señalan las calles sepultadas. Su luz late como un corazón.",
    de: "Weiße Lilien säumen die verschütteten Straßen. Sein Licht pulsiert wie ein Herz.",
    fr: "Des lys blancs dessinent les rues ensevelies. Sa lumière bat comme un cœur.",
    zh: "白百合勾出深埋的街巷。微光如心跳般明灭。",
    jp: "白百合が埋もれた道を縁取る。その光は鼓動のように脈打つ。",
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
  cost: 3,
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["damage-or-reflection", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

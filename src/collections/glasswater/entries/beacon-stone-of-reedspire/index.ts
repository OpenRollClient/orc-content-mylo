import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "032",
  name: {
    en: "Beacon Stone of Reedspire",
    es: "Piedra guía de Torrejunco",
    de: "Leuchtstein von Schilfturm",
    fr: "Pierre-balise de Tour-Roseau",
    zh: "芦苇塔的引航石",
    jp: "葦の塔の導きの石",
  },
  flavor: {
    en: "Herons nest above the flood line. Its glow pulses like a heartbeat.",
    es: "Las garzas anidan sobre la marca de la crecida. Su luz late como un corazón.",
    de: "Reiher nisten über der Hochwassermarke. Sein Licht pulsiert wie ein Herz.",
    fr: "Les hérons nichent au-dessus du niveau des crues. Sa lumière bat comme un cœur.",
    zh: "苍鹭在洪痕上方筑巢。微光如心跳般明灭。",
    jp: "水の跡より高く、サギが巣を編む。その光は鼓動のように脈打つ。",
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
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;

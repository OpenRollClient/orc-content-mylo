import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "064",
  name: {
    en: "Beacon Stone of Lantern Reach",
    es: "Piedra guía de Canalfarol",
    de: "Leuchtstein von Laternenfleet",
    fr: "Pierre-balise de Port-Lanterne",
    zh: "灯河的引航石",
    jp: "灯籠水路の導きの石",
  },
  flavor: {
    en: "One lamp still burns underwater. Its glow pulses like a heartbeat.",
    es: "Un farol sigue encendido bajo el agua. Su luz late como un corazón.",
    de: "Unter Wasser brennt noch eine Laterne. Sein Licht pulsiert wie ein Herz.",
    fr: "Une lanterne brûle encore sous l’eau. Sa lumière bat comme un cœur.",
    zh: "水下还有一盏灯亮着。微光如心跳般明灭。",
    jp: "水底にまだ一つ灯がともる。その光は鼓動のように脈打つ。",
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
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "mill", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
